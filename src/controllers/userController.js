const userService = require('../services/userService');
const { validateRegistration, validateLogin } = require('../utils/validation');
const { ValidationError } = require('../utils/errors');

class UserController {
  async register(req, res, next) {
    try {
      const { error } = validateRegistration(req.body);
      if (error) {
        throw new ValidationError(error.details[0].message);
      }

      const { user, token } = await userService.register(req.body);

      res.status(201).json({
        success: true,
        data: { user, token }
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { error } = validateLogin(req.body);
      if (error) {
        throw new ValidationError(error.details[0].message);
      }

      const { email, password } = req.body;
      const { user, token } = await userService.login(email, password);

      res.json({
        success: true,
        data: { user, token }
      });
    } catch (error) {
      next(error);
    }
  }

  async getUserById(req, res, next) {
    try {
      const user = await userService.getUserById(req.params.id, req.user);
      
      res.json({
        success: true,
        data: user
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllUsers(req, res, next) {
    try {
      const filters = {
        role: req.query.role,
        status: req.query.status
      };

      const users = await userService.getAllUsers(filters, req.user);
      
      res.json({
        success: true,
        count: users.length,
        data: users
      });
    } catch (error) {
      next(error);
    }
  }

  async updateUserStatus(req, res, next) {
    try {
      const { status } = req.body;
      if (!status) {
        throw new ValidationError('Status is required');
      }

      const user = await userService.updateUserStatus(
        req.params.id, 
        status, 
        req.user
      );

      res.json({
        success: true,
        data: user
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UserController();