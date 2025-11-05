const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    category: {
        type: String,
        required: true,
        enum: ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Drinks', 'Appetizer', 'Main Course', 'Side Dish'],
        default: 'Main Course'
    },
    image_url: {
        type: String,
        required: false,
        default: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop'
    },
    // The key part: referencing the Allergen model
    allergens: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Allergen'
    }],
    is_featured: {
        type: Boolean,
        default: false
    },
    preparation_time: {
        type: Number, // in minutes
        default: 15
    }
}, { timestamps: true }); // Automatically adds createdAt and updatedAt fields

// Virtual for allergen count
menuItemSchema.virtual('allergenCount').get(function() {
    return this.allergens.length;
});

// Virtual for safety status
menuItemSchema.virtual('isSafe').get(function() {
    return this.allergens.length === 0;
});

// Virtual for danger status (2+ allergens)
menuItemSchema.virtual('isDangerous').get(function() {
    return this.allergens.length >= 2;
});

// Ensure virtual fields are serialized
menuItemSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('MenuItem', menuItemSchema);