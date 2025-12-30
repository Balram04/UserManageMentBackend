const express = require('express');
const router = express.Router();
const { signup, login, getCurrentUser, logout } = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const { 
  signupValidation, 
  loginValidation, 
  handleValidationErrors 
} = require('../middleware/validation');

// Public routes
router.post('/signup', signupValidation, handleValidationErrors, signup);
router.post('/login', loginValidation, handleValidationErrors, login);

// Protected routes
router.get('/me', authenticate, getCurrentUser);
router.post('/logout', authenticate, logout);

module.exports = router;
