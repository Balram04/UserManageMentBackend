const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, changePassword } = require('../controllers/userController');
const { authenticate } = require('../middleware/auth');
const { 
  updateProfileValidation, 
  changePasswordValidation, 
  handleValidationErrors 
} = require('../middleware/validation');

// All routes are protected
router.use(authenticate);

router.get('/profile', getProfile);
router.put('/profile', updateProfileValidation, handleValidationErrors, updateProfile);
router.put('/change-password', changePasswordValidation, handleValidationErrors, changePassword);

module.exports = router;
