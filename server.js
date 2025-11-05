// MP/Backend/server.js

// 1. IMPORTS & CONFIG
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const PORT = process.env.PORT || 5000;

// 2. EXPRESS APP INITIALIZATION (THIS MUST BE DONE HERE)
const app = express(); // <--- This line is necessary!

// 3. MIDDLEWARE (Before Routes)
app.use(cors());
app.use(express.json());

// 4. ROUTES (Link your route files here)
const menuRoutes = require('./routes/menuRoutes');
const allergenRoutes = require('./routes/allergenRoutes');
const authRoutes = require('./routes/authRoutes');

app.use('/api/menu', menuRoutes);
app.use('/api/allergens', allergenRoutes);
app.use('/api/auth', authRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({ 
        status: 'OK', 
        message: 'Food Allergy Awareness API is running',
        timestamp: new Date().toISOString()
    });
});

// 5. DB CONNECTION AND SERVER START
mongoose.connect(process.env.MONGO_URI, {
    // ... options (if any)
})
    .then(async () => {
        console.log('✅ MongoDB connected successfully.');
        
        // Seed database if needed
        const { seedDatabase } = require('./scripts/seedDatabase');
        const MenuItem = require('./models/MenuItem');
        const Allergen = require('./models/Allergen');
        
        // Check if database is empty and seed if necessary
        const menuItemCount = await MenuItem.countDocuments();
        const allergenCount = await Allergen.countDocuments();
        
        if (menuItemCount === 0 || allergenCount === 0) {
            console.log('🌱 Database appears empty, seeding with sample data...');
            await seedDatabase();
        } else {
            console.log(`📊 Database already contains ${menuItemCount} menu items and ${allergenCount} allergens`);
        }
        
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`📋 API Documentation: http://localhost:${PORT}/api/health`);
        });
    })
    .catch((error) => {
        console.error('❌ FATAL DB CONNECTION ERROR:');
        console.error(error);
        process.exit(1);
    });