const express = require('express');
const router = express.Router();
const allergenController = require('../controllers/allergenController');
const { authenticateToken, requireAdmin, optionalAuth } = require('../middleware/auth');

// Public routes (no authentication required)
// GET: Get all allergens (Customer/Admin - for filter list)
router.get('/', optionalAuth, allergenController.getAllergens);

// GET: Get single allergen by ID
router.get('/:id', optionalAuth, allergenController.getAllergenById);

// GET: Get allergen statistics
router.get('/stats/overview', optionalAuth, allergenController.getAllergenStats);

// Protected admin routes
// POST: Create a new allergen (Admin)
router.post('/', authenticateToken, requireAdmin, allergenController.createAllergen);

// PUT: Update a specific allergen by ID (Admin)
router.put('/:id', authenticateToken, requireAdmin, allergenController.updateAllergen);

// DELETE: Delete a specific allergen by ID (Admin)
router.delete('/:id', authenticateToken, requireAdmin, allergenController.deleteAllergen);

module.exports = router;