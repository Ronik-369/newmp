const Allergen = require('../models/Allergen');

// GET all allergens (Customer/Admin function)
exports.getAllergens = async (req, res) => {
    try {
        const allergens = await Allergen.find({ is_active: true })
            .sort({ name: 1 });
        res.status(200).json(allergens);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET single allergen by ID
exports.getAllergenById = async (req, res) => {
    try {
        const allergen = await Allergen.findById(req.params.id);
        if (!allergen) {
            return res.status(404).json({ message: "Allergen not found." });
        }
        res.status(200).json(allergen);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST a new allergen (Admin function)
exports.createAllergen = async (req, res) => {
    try {
        const { name, icon_class, description, severity_level } = req.body;
        
        // Check if allergen with same name already exists
        const existingAllergen = await Allergen.findOne({ name: { $regex: new RegExp(`^${name}$`, 'i') } });
        if (existingAllergen) {
            return res.status(400).json({ message: "Allergen with this name already exists." });
        }

        const newAllergen = await Allergen.create({ 
            name, 
            icon_class: icon_class || '⚠️',
            description: description || '',
            severity_level: severity_level || 'Medium'
        });
        
        res.status(201).json(newAllergen);
    } catch (error) {
        res.status(400).json({ message: "Could not create allergen.", error: error.message });
    }
};

// PUT/PATCH to update an allergen (Admin function)
exports.updateAllergen = async (req, res) => {
    try {
        const updatedAllergen = await Allergen.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        );
        if (!updatedAllergen) {
            return res.status(404).json({ message: "Allergen not found." });
        }
        res.status(200).json(updatedAllergen);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE an allergen (Admin function)
exports.deleteAllergen = async (req, res) => {
    try {
        // Check if allergen is being used in any menu items
        const MenuItem = require('../models/MenuItem');
        const menuItemsWithAllergen = await MenuItem.find({ allergens: req.params.id });
        
        if (menuItemsWithAllergen.length > 0) {
            return res.status(400).json({ 
                message: `Cannot delete allergen. It is currently used in ${menuItemsWithAllergen.length} menu item(s).` 
            });
        }

        const deletedAllergen = await Allergen.findByIdAndDelete(req.params.id);
        if (!deletedAllergen) {
            return res.status(404).json({ message: "Allergen not found." });
        }
        res.status(200).json({ message: "Allergen deleted successfully." });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET allergen statistics
exports.getAllergenStats = async (req, res) => {
    try {
        const totalAllergens = await Allergen.countDocuments();
        const activeAllergens = await Allergen.countDocuments({ is_active: true });
        
        const severityStats = await Allergen.aggregate([
            { $group: { _id: '$severity_level', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);

        res.status(200).json({
            totalAllergens,
            activeAllergens,
            severityStats
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};