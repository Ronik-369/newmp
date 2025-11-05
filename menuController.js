const MenuItem = require('../models/MenuItem');
const Allergen = require('../models/Allergen');

// GET all menu items (for admin dashboard)
exports.getAllMenuItems = async (req, res) => {
    try {
        const menuItems = await MenuItem.find()
            .populate('allergens')
            .sort({ createdAt: -1 });
        res.status(200).json(menuItems);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET menu items WITH THE CRUCIAL ALLERGY FILTER
exports.getFilteredMenu = async (req, res) => {
    try {
        // Query parameters
        const { avoid, category, search, featured } = req.query;
        let query = {};

        // If the user specified allergens to avoid
        if (avoid) {
            // Convert comma-separated string of allergen IDs into an array
            const allergensToAvoid = avoid.split(',');
            // Mongoose query: find all items where the 'allergens' array 
            // does NOT contain any of the IDs in allergensToAvoid (using $nin)
            query.allergens = { $nin: allergensToAvoid };
        }

        // Filter by category
        if (category && category !== 'All') {
            query.category = category;
        }

        // Search by name or description
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        // Filter featured items
        if (featured === 'true') {
            query.is_featured = true;
        }

        // Find items, and use .populate() to include the full allergen objects (names, icons)
        const menuItems = await MenuItem.find(query)
            .populate('allergens')
            .sort({ is_featured: -1, createdAt: -1 });

        res.status(200).json(menuItems);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET single menu item by ID
exports.getMenuItemById = async (req, res) => {
    try {
        const menuItem = await MenuItem.findById(req.params.id).populate('allergens');
        if (!menuItem) {
            return res.status(404).json({ message: "Menu item not found." });
        }
        res.status(200).json(menuItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST a new menu item (Admin function)
exports.createMenuItem = async (req, res) => {
    try {
        const { name, description, price, category, image_url, allergens, is_featured, preparation_time } = req.body;
        
        // Validate allergens exist
        if (allergens && allergens.length > 0) {
            const validAllergens = await Allergen.find({ _id: { $in: allergens } });
            if (validAllergens.length !== allergens.length) {
                return res.status(400).json({ message: "One or more allergens not found." });
            }
        }

        const newMenuItem = await MenuItem.create({ 
            name, 
            description, 
            price, 
            category,
            image_url,
            allergens: allergens || [],
            is_featured: is_featured || false,
            preparation_time: preparation_time || 15
        });
        
        const populatedItem = await MenuItem.findById(newMenuItem._id).populate('allergens');
        res.status(201).json(populatedItem);
    } catch (error) {
        res.status(400).json({ message: "Could not create menu item.", error: error.message });
    }
};

// PUT/PATCH to update a menu item (Admin function)
exports.updateMenuItem = async (req, res) => {
    try {
        const { allergens } = req.body;
        
        // Validate allergens exist if provided
        if (allergens && allergens.length > 0) {
            const validAllergens = await Allergen.find({ _id: { $in: allergens } });
            if (validAllergens.length !== allergens.length) {
                return res.status(400).json({ message: "One or more allergens not found." });
            }
        }

        const updatedItem = await MenuItem.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        ).populate('allergens');
        
        if (!updatedItem) {
            return res.status(404).json({ message: "Menu item not found." });
        }
        res.status(200).json(updatedItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE a menu item (Admin function)
exports.deleteMenuItem = async (req, res) => {
    try {
        const deletedItem = await MenuItem.findByIdAndDelete(req.params.id);
        if (!deletedItem) {
            return res.status(404).json({ message: "Menu item not found." });
        }
        res.status(200).json({ message: "Menu item deleted successfully." });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET menu statistics
exports.getMenuStats = async (req, res) => {
    try {
        const totalItems = await MenuItem.countDocuments();
        const safeItems = await MenuItem.countDocuments({ allergens: { $size: 0 } });
        const dangerousItems = await MenuItem.countDocuments({ allergens: { $gte: 2 } });
        const featuredItems = await MenuItem.countDocuments({ is_featured: true });
        
        const categoryStats = await MenuItem.aggregate([
            { $group: { _id: '$category', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);

        res.status(200).json({
            totalItems,
            safeItems,
            dangerousItems,
            featuredItems,
            categoryStats
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};