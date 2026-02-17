const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { ValidationError, AuthenticationError, NotFoundError } = require('../utils/errors');

class UserService {
  async register(userData) {
    console.log('=== UserService.register started ===');
    console.log('Email:', userData.email);
    
    try {
      console.log('Checking for existing user...');
      const existingUser = await User.findOne({ email: userData.email });
      if (existingUser) {
        console.log('User already exists');
        throw new ValidationError('Email already registered');
      }
      console.log('No existing user found');

      console.log('Hashing password...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(userData.password, salt);
      console.log('Password hashed successfully');

      console.log('Creating new user with hashed password...');
      const user = new User({
        fullName: userData.fullName,
        email: userData.email,
        password: hashedPassword,  
        birthDate: userData.birthDate,
        role: userData.role || 'user',
        status: 'active'
      });
      
      console.log('Saving user to database...');
      await user.save();
      console.log('User saved successfully with ID:', user._id);

      console.log('Generating token...');
      const token = this.generateToken(user._id);
      console.log('Token generated');

      return { user, token };
    } catch (error) {
      console.log('ERROR in register:', error);
      throw error;
    }
  }

  async login(email, password) {
    console.log('=== UserService.login started ===');
    console.log('Email:', email);
    
    try {
      const user = await User.findOne({ email }).select('+password');
      
      if (!user) {
        console.log('User not found');
        throw new AuthenticationError('Invalid credentials');
      }
      console.log('User found:', user._id);

      console.log('Comparing passwords...');
      const isValid = await bcrypt.compare(password, user.password);
      console.log('Password valid?', isValid);
      
      if (!isValid) {
        throw new AuthenticationError('Invalid credentials');
      }

      user.password = undefined;

      console.log('Generating token...');
      const token = this.generateToken(user._id);

      return { user, token };
    } catch (error) {
      console.log('ERROR in login:', error);
      throw error;
    }
  }

  async getUserById(userId, requestingUser) {
    const user = await User.findById(userId);
    
    if (!user) {
      throw new NotFoundError('User not found');
    }

    const isSelf = requestingUser._id.toString() === userId;
    const isAdmin = requestingUser.role === 'admin';
    
    if (!isAdmin && !isSelf) {
      throw new AuthenticationError('Access denied');
    }

    return user;
  }

  async getAllUsers(filters, requestingUser) {
    if (requestingUser.role !== 'admin') {
      throw new AuthenticationError('Admin access required');
    }

    const query = {};
    if (filters.role) query.role = filters.role;
    if (filters.status) query.status = filters.status;

    return await User.find(query);
  }

  async updateUserStatus(userId, status, requestingUser) {
    const user = await User.findById(userId);
    
    if (!user) {
      throw new NotFoundError('User not found');
    }

    const isSelf = requestingUser._id.toString() === userId;
    const isAdmin = requestingUser.role === 'admin';
    
    if (!isAdmin && !isSelf) {
      throw new AuthenticationError('Access denied');
    }

    user.status = status;
    await user.save();

    return user;
  }

  generateToken(userId) {
    return jwt.sign(
      { userId },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
  }
}

module.exports = new UserService();