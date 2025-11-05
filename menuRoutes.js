const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const { authenticateToken, requireAdmin, optionalAuth } = require('../middleware/auth');

// Public routes (no authentication required)
// GET: Get the filtered menu (Customer - Core Feature)
router.get('/', optionalAuth, menuController.getFilteredMenu);

// GET: Get single menu item by ID
router.get('/:id', optionalAuth, menuController.getMenuItemById);

// GET: Get menu statistics
router.get('/stats/overview', optionalAuth, menuController.getMenuStats);

// Protected admin routes
// GET: Get all menu items (Admin dashboard)
router.get('/admin/all', authenticateToken, requireAdmin, menuController.getAllMenuItems);

// POST: Create a new menu item (Admin)
router.post('/', authenticateToken, requireAdmin, menuController.createMenuItem);

// PUT: Update a specific menu item by ID (Admin)
router.put('/:id', authenticateToken, requireAdmin, menuController.updateMenuItem);

// DELETE: Delete a specific menu item by ID (Admin)
router.delete('/:id', authenticateToken, requireAdmin, menuController.deleteMenuItem);

module.exports = router;