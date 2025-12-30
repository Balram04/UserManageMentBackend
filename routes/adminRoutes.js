const express = require('express');
const router = express.Router();
const { 
  getAllUsers, 
  getUserById, 
  activateUser, 
  deactivateUser, 
  deleteUser,
  getStats 
} = require('../controllers/adminController');
const { authenticate, isAdmin } = require('../middleware/auth');

// All routes are protected and require admin role
router.use(authenticate);
router.use(isAdmin);

router.get('/stats', getStats);
router.get('/users', getAllUsers);
router.get('/users/:id', getUserById);
router.patch('/users/:id/activate', activateUser);
router.patch('/users/:id/deactivate', deactivateUser);
router.delete('/users/:id', deleteUser);

module.exports = router;
