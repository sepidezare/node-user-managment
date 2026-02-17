const express = require('express');
const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/register', userController.register);
router.post('/login', userController.login);

router.get('/users/:id', authenticate, userController.getUserById);
router.patch('/users/:id/status', authenticate, userController.updateUserStatus);

router.get('/users', authenticate, authorize('admin'), userController.getAllUsers);

module.exports = router;