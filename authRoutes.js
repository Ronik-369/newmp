const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');

// Public routes
// POST: Register new admin user
router.post('/register', authController.register);

// POST: Login user
router.post('/login', authController.login);

// Protected routes
// GET: Get current user profile
router.get('/profile', authenticateToken, authController.getProfile);

// PUT: Update user profile
router.put('/profile', authenticateToken, authController.updateProfile);

// PUT: Change password
router.put('/change-password', authenticateToken, authController.changePassword);

module.exports = router;

