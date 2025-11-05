const mongoose = require('mongoose');

const allergenSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    // Used for an appealing visual tag on the frontend
    icon_class: {
        type: String,
        required: true,
        default: '🥛'
    },
    description: {
        type: String,
        required: false,
        default: ''
    },
    severity_level: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Critical'],
        default: 'Medium'
    },
    is_active: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

// Create slug from name before saving
allergenSchema.pre('save', function(next) {
    if (this.isModified('name') && !this.slug) {
        this.slug = this.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    }
    next();
});

module.exports = mongoose.model('Allergen', allergenSchema);