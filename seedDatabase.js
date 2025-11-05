const mongoose = require('mongoose');
const Allergen = require('../models/Allergen');
const MenuItem = require('../models/MenuItem');
const User = require('../models/User');

// Sample allergens data
const allergensData = [
    { name: 'Milk', slug: 'milk', icon_class: '🥛', description: 'Dairy products and milk derivatives', severity_level: 'High' },
    { name: 'Egg', slug: 'egg', icon_class: '🥚', description: 'Eggs and egg products', severity_level: 'High' },
    { name: 'Peanuts', slug: 'peanuts', icon_class: '🥜', description: 'Peanuts and peanut products', severity_level: 'Critical' },
    { name: 'Wheat', slug: 'wheat', icon_class: '🌾', description: 'Wheat and gluten-containing grains', severity_level: 'Medium' },
    { name: 'Soy', slug: 'soy', icon_class: '🌱', description: 'Soybeans and soy products', severity_level: 'Medium' },
    { name: 'Fish', slug: 'fish', icon_class: '🐟', description: 'Fish and fish products', severity_level: 'High' },
    { name: 'Shellfish', slug: 'shellfish', icon_class: '🍤', description: 'Crustaceans and mollusks', severity_level: 'Critical' },
    { name: 'Tree Nuts', slug: 'tree-nuts', icon_class: '🌰', description: 'Tree nuts and tree nut products', severity_level: 'Critical' },
    { name: 'Sesame', slug: 'sesame', icon_class: '⚪️', description: 'Sesame seeds and sesame products', severity_level: 'Medium' }
];

// Sample menu items data
const menuItemsData = [
    // SAFE ITEMS (no allergens)
    {
        name: 'Vegan Buddha Bowl',
        description: 'Fresh quinoa, roasted vegetables, avocado, and tahini dressing',
        price: 14.99,
        category: 'Lunch',
        image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&q=80',
        allergens: [],
        is_featured: true,
        preparation_time: 15
    },
    {
        name: 'Quinoa Salad',
        description: 'Mixed quinoa with cucumber, tomatoes, red onion, and lemon vinaigrette',
        price: 12.99,
        category: 'Lunch',
        image_url: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop&q=80',
        allergens: [],
        is_featured: false,
        preparation_time: 10
    },
    {
        name: 'Vegan Lentil Soup',
        description: 'Hearty lentil soup with vegetables and herbs',
        price: 9.99,
        category: 'Lunch',
        image_url: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop&q=80',
        allergens: [],
        is_featured: false,
        preparation_time: 20
    },
    {
        name: 'Mango Sorbet',
        description: 'Refreshing mango sorbet made with fresh mangoes',
        price: 6.99,
        category: 'Dessert',
        image_url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop&q=80',
        allergens: [],
        is_featured: true,
        preparation_time: 5
    },
    {
        name: 'Fresh Fruit Bowl',
        description: 'Seasonal fresh fruits with mint garnish',
        price: 8.99,
        category: 'Breakfast',
        image_url: 'https://images.unsplash.com/photo-1567306301408-9b74779a11af?w=400&h=300&fit=crop&q=80',
        allergens: [],
        is_featured: false,
        preparation_time: 5
    },
    {
        name: 'Green Smoothie',
        description: 'Spinach, banana, apple, and coconut water',
        price: 7.99,
        category: 'Drinks',
        image_url: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop&q=80',
        allergens: [],
        is_featured: false,
        preparation_time: 5
    },
    {
        name: 'Roasted Vegetable Medley',
        description: 'Seasonal roasted vegetables with herbs and olive oil',
        price: 11.99,
        category: 'Side Dish',
        image_url: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop&q=80',
        allergens: [],
        is_featured: false,
        preparation_time: 25
    },
    {
        name: 'Coconut Rice',
        description: 'Fragrant jasmine rice cooked with coconut milk',
        price: 8.99,
        category: 'Side Dish',
        image_url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop&q=80',
        allergens: [],
        is_featured: false,
        preparation_time: 20
    },
    {
        name: 'Herbal Tea',
        description: 'Selection of premium herbal teas',
        price: 4.99,
        category: 'Drinks',
        image_url: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop&q=80',
        allergens: [],
        is_featured: false,
        preparation_time: 3
    },
    {
        name: 'Veggie Wrap',
        description: 'Fresh vegetables wrapped in a tortilla with hummus',
        price: 10.99,
        category: 'Lunch',
        image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&q=80',
        allergens: [],
        is_featured: false,
        preparation_time: 8
    },

    // SINGLE ALLERGEN ITEMS
    {
        name: 'Tofu Stir-Fry',
        description: 'Crispy tofu with mixed vegetables in soy sauce',
        price: 13.99,
        category: 'Main Course',
        image_url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&q=80',
        allergens: ['soy'], // Will be replaced with ObjectId
        is_featured: false,
        preparation_time: 15
    },
    {
        name: 'Lemon Garlic Salmon',
        description: 'Fresh salmon fillet with lemon garlic butter',
        price: 18.99,
        category: 'Main Course',
        image_url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop&q=80',
        allergens: ['fish'],
        is_featured: true,
        preparation_time: 20
    },
    {
        name: 'Spaghetti Bolognese',
        description: 'Classic Italian pasta with meat sauce',
        price: 15.99,
        category: 'Main Course',
        image_url: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d946?w=400&h=300&fit=crop&q=80',
        allergens: ['wheat'],
        is_featured: false,
        preparation_time: 25
    },
    {
        name: 'Caesar Salad',
        description: 'Romaine lettuce with parmesan cheese and croutons',
        price: 12.99,
        category: 'Lunch',
        image_url: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop&q=80',
        allergens: ['milk'],
        is_featured: false,
        preparation_time: 10
    },
    {
        name: 'Coconut Curry',
        description: 'Creamy coconut curry with vegetables and rice',
        price: 14.99,
        category: 'Main Course',
        image_url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop&q=80',
        allergens: ['tree-nuts'],
        is_featured: false,
        preparation_time: 30
    },
    {
        name: 'Margherita Pizza',
        description: 'Classic pizza with tomato sauce, mozzarella, and basil',
        price: 16.99,
        category: 'Main Course',
        image_url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'wheat'],
        is_featured: true,
        preparation_time: 20
    },
    {
        name: 'Pancakes',
        description: 'Fluffy pancakes with maple syrup and butter',
        price: 9.99,
        category: 'Breakfast',
        image_url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'egg', 'wheat'],
        is_featured: false,
        preparation_time: 15
    },
    {
        name: 'Thai Peanut Noodles',
        description: 'Rice noodles with peanut sauce and vegetables',
        price: 13.99,
        category: 'Main Course',
        image_url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop&q=80',
        allergens: ['peanuts', 'soy'],
        is_featured: false,
        preparation_time: 18
    },
    {
        name: 'Shrimp Fried Rice',
        description: 'Wok-fried rice with shrimp, vegetables, and soy sauce',
        price: 15.99,
        category: 'Main Course',
        image_url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&q=80',
        allergens: ['shellfish', 'egg', 'soy'],
        is_featured: false,
        preparation_time: 20
    },
    {
        name: 'Sesame Noodles',
        description: 'Cold noodles with sesame dressing and vegetables',
        price: 12.99,
        category: 'Lunch',
        image_url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop&q=80',
        allergens: ['wheat', 'soy', 'sesame'],
        is_featured: false,
        preparation_time: 12
    },

    // DANGEROUS ITEMS (2+ allergens)
    {
        name: 'Chocolate Brownie',
        description: 'Rich chocolate brownie with nuts and ice cream',
        price: 7.99,
        category: 'Dessert',
        image_url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'wheat', 'tree-nuts'],
        is_featured: true,
        preparation_time: 5
    },
    {
        name: 'Cheesecake',
        description: 'New York style cheesecake with graham cracker crust',
        price: 8.99,
        category: 'Dessert',
        image_url: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'egg', 'wheat'],
        is_featured: false,
        preparation_time: 5
    },
    {
        name: 'Peanut Butter Smoothie',
        description: 'Creamy smoothie with peanut butter and banana',
        price: 8.99,
        category: 'Drinks',
        image_url: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop&q=80',
        allergens: ['peanuts', 'milk'],
        is_featured: false,
        preparation_time: 5
    },
    {
        name: 'Almond Croissant',
        description: 'Buttery croissant filled with almond paste',
        price: 6.99,
        category: 'Breakfast',
        image_url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'wheat', 'tree-nuts'],
        is_featured: false,
        preparation_time: 5
    },
    {
        name: 'Fish Tacos',
        description: 'Grilled fish tacos with cabbage slaw and lime',
        price: 14.99,
        category: 'Lunch',
        image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&q=80',
        allergens: ['fish', 'wheat'],
        is_featured: false,
        preparation_time: 18
    },
    {
        name: 'Shrimp Tacos',
        description: 'Grilled shrimp tacos with avocado and salsa',
        price: 15.99,
        category: 'Lunch',
        image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&q=80',
        allergens: ['shellfish', 'fish'],
        is_featured: false,
        preparation_time: 18
    },
    {
        name: 'Grilled Chicken Salad',
        description: 'Mixed greens with grilled chicken, cheese, and croutons',
        price: 13.99,
        category: 'Lunch',
        image_url: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'wheat'],
        is_featured: false,
        preparation_time: 12
    },
    {
        name: 'French Toast',
        description: 'Thick slices of bread dipped in egg batter and fried',
        price: 10.99,
        category: 'Breakfast',
        image_url: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'egg', 'wheat'],
        is_featured: false,
        preparation_time: 12
    },
    {
        name: 'Ice Cream Sundae',
        description: 'Vanilla ice cream with chocolate sauce and nuts',
        price: 6.99,
        category: 'Dessert',
        image_url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'tree-nuts'],
        is_featured: false,
        preparation_time: 3
    },
    {
        name: 'Crab Cakes',
        description: 'Pan-seared crab cakes with lemon aioli',
        price: 17.99,
        category: 'Appetizer',
        image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&q=80',
        allergens: ['shellfish', 'egg', 'wheat'],
        is_featured: true,
        preparation_time: 25
    },
    {
        name: 'Lobster Roll',
        description: 'Fresh lobster meat in a buttered roll',
        price: 22.99,
        category: 'Lunch',
        image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&q=80',
        allergens: ['shellfish', 'milk', 'wheat'],
        is_featured: true,
        preparation_time: 15
    },
    {
        name: 'Tiramisu',
        description: 'Classic Italian dessert with coffee and mascarpone',
        price: 9.99,
        category: 'Dessert',
        image_url: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'egg', 'wheat'],
        is_featured: false,
        preparation_time: 5
    },
    {
        name: 'Chicken Parmesan',
        description: 'Breaded chicken breast with marinara and mozzarella',
        price: 18.99,
        category: 'Main Course',
        image_url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'egg', 'wheat'],
        is_featured: false,
        preparation_time: 30
    },
    {
        name: 'Fish and Chips',
        description: 'Beer-battered fish with crispy fries',
        price: 16.99,
        category: 'Main Course',
        image_url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop&q=80',
        allergens: ['fish', 'wheat'],
        is_featured: false,
        preparation_time: 25
    },
    {
        name: 'Nutella Crepes',
        description: 'Thin pancakes filled with Nutella and bananas',
        price: 11.99,
        category: 'Dessert',
        image_url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'egg', 'wheat', 'tree-nuts'],
        is_featured: false,
        preparation_time: 15
    },
    {
        name: 'Seafood Paella',
        description: 'Spanish rice dish with shrimp, mussels, and saffron',
        price: 24.99,
        category: 'Main Course',
        image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&q=80',
        allergens: ['shellfish', 'fish'],
        is_featured: true,
        preparation_time: 45
    },
    {
        name: 'Chocolate Chip Cookies',
        description: 'Freshly baked cookies with chocolate chips',
        price: 4.99,
        category: 'Dessert',
        image_url: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'egg', 'wheat'],
        is_featured: false,
        preparation_time: 5
    },
    {
        name: 'Eggs Benedict',
        description: 'Poached eggs on English muffins with hollandaise sauce',
        price: 13.99,
        category: 'Breakfast',
        image_url: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'egg', 'wheat'],
        is_featured: false,
        preparation_time: 20
    },
    {
        name: 'Waffles',
        description: 'Belgian waffles with syrup and whipped cream',
        price: 10.99,
        category: 'Breakfast',
        image_url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'egg', 'wheat'],
        is_featured: false,
        preparation_time: 15
    },
    {
        name: 'Mac and Cheese',
        description: 'Creamy macaroni and cheese with breadcrumbs',
        price: 12.99,
        category: 'Main Course',
        image_url: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d946?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'wheat'],
        is_featured: false,
        preparation_time: 20
    },
    {
        name: 'Chicken Wings',
        description: 'Buffalo wings with blue cheese dip',
        price: 14.99,
        category: 'Appetizer',
        image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'wheat'],
        is_featured: false,
        preparation_time: 25
    },
    {
        name: 'Caesar Wrap',
        description: 'Caesar salad wrapped in a tortilla',
        price: 11.99,
        category: 'Lunch',
        image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'wheat'],
        is_featured: false,
        preparation_time: 8
    },
    {
        name: 'Fish Burger',
        description: 'Grilled fish patty with lettuce and tartar sauce',
        price: 15.99,
        category: 'Lunch',
        image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&q=80',
        allergens: ['fish', 'wheat', 'egg'],
        is_featured: false,
        preparation_time: 18
    },
    {
        name: 'Chocolate Mousse',
        description: 'Rich chocolate mousse with whipped cream',
        price: 7.99,
        category: 'Dessert',
        image_url: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'egg'],
        is_featured: false,
        preparation_time: 5
    },
    {
        name: 'Crab Bisque',
        description: 'Creamy soup with crab meat and sherry',
        price: 9.99,
        category: 'Appetizer',
        image_url: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop&q=80',
        allergens: ['shellfish', 'milk'],
        is_featured: false,
        preparation_time: 20
    },
    {
        name: 'Almond Milk Latte',
        description: 'Espresso with steamed almond milk',
        price: 5.99,
        category: 'Drinks',
        image_url: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop&q=80',
        allergens: ['tree-nuts'],
        is_featured: false,
        preparation_time: 5
    },
    {
        name: 'Soy Milk Cappuccino',
        description: 'Espresso with steamed soy milk foam',
        price: 5.99,
        category: 'Drinks',
        image_url: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop&q=80',
        allergens: ['soy'],
        is_featured: false,
        preparation_time: 5
    },
    {
        name: 'Peanut Butter Cookies',
        description: 'Soft cookies made with peanut butter',
        price: 4.99,
        category: 'Dessert',
        image_url: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop&q=80',
        allergens: ['peanuts', 'egg', 'wheat'],
        is_featured: false,
        preparation_time: 5
    },
    {
        name: 'Sesame Chicken',
        description: 'Breaded chicken with sesame seeds and sweet sauce',
        price: 16.99,
        category: 'Main Course',
        image_url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&q=80',
        allergens: ['sesame', 'wheat', 'egg'],
        is_featured: false,
        preparation_time: 25
    },
    {
        name: 'Tuna Salad Sandwich',
        description: 'Tuna salad with lettuce and tomato on bread',
        price: 12.99,
        category: 'Lunch',
        image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&q=80',
        allergens: ['fish', 'wheat'],
        is_featured: false,
        preparation_time: 8
    },
    {
        name: 'Walnut Brownie',
        description: 'Chocolate brownie with walnuts and ice cream',
        price: 7.99,
        category: 'Dessert',
        image_url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&q=80',
        allergens: ['milk', 'wheat', 'tree-nuts'],
        is_featured: false,
        preparation_time: 5
    },
    {
        name: 'Calamari',
        description: 'Fried squid rings with marinara sauce',
        price: 13.99,
        category: 'Appetizer',
        image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&q=80',
        allergens: ['shellfish', 'wheat'],
        is_featured: false,
        preparation_time: 15
    },
    {
        name: 'Honey Mustard Chicken',
        description: 'Grilled chicken with honey mustard sauce',
        price: 15.99,
        category: 'Main Course',
        image_url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&q=80',
        allergens: ['wheat'],
        is_featured: false,
        preparation_time: 20
    },
    {
        name: 'Coconut Shrimp',
        description: 'Breaded shrimp with coconut flakes',
        price: 16.99,
        category: 'Appetizer',
        image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&q=80',
        allergens: ['shellfish', 'wheat', 'tree-nuts'],
        is_featured: false,
        preparation_time: 20
    }
];

// Default admin user
const adminUser = {
    username: 'admin',
    email: 'admin@allergyaware.com',
    password: 'admin123',
    role: 'admin'
};

const seedDatabase = async () => {
    try {
        console.log('🌱 Starting database seeding...');

        // Clear existing data
        await MenuItem.deleteMany({});
        await Allergen.deleteMany({});
        await User.deleteMany({});

        console.log('🗑️ Cleared existing data');

        // Create allergens
        const createdAllergens = await Allergen.insertMany(allergensData);
        console.log(`✅ Created ${createdAllergens.length} allergens`);

        // Create allergen mapping for menu items
        const allergenMap = {};
        createdAllergens.forEach(allergen => {
            allergenMap[allergen.slug] = allergen._id;
        });

        // Replace allergen slugs with ObjectIds in menu items
        const menuItemsWithIds = menuItemsData.map(item => ({
            ...item,
            allergens: item.allergens.map(slug => allergenMap[slug])
        }));

        // Create menu items
        const createdMenuItems = await MenuItem.insertMany(menuItemsWithIds);
        console.log(`✅ Created ${createdMenuItems.length} menu items`);

        // Create admin user
        const createdUser = await User.create(adminUser);
        console.log(`✅ Created admin user: ${createdUser.username}`);

        // Display statistics
        const safeItems = createdMenuItems.filter(item => item.allergens.length === 0).length;
        const dangerousItems = createdMenuItems.filter(item => item.allergens.length >= 2).length;
        const singleAllergenItems = createdMenuItems.filter(item => item.allergens.length === 1).length;

        console.log('\n📊 Database Seeding Complete!');
        console.log('================================');
        console.log(`🍽️  Total Menu Items: ${createdMenuItems.length}`);
        console.log(`✅ Safe Items (0 allergens): ${safeItems}`);
        console.log(`⚠️  Single Allergen Items: ${singleAllergenItems}`);
        console.log(`🚨 Dangerous Items (2+ allergens): ${dangerousItems}`);
        console.log(`🏷️  Total Allergens: ${createdAllergens.length}`);
        console.log(`👤 Admin User: ${createdUser.username}`);
        console.log('================================\n');

    } catch (error) {
        console.error('❌ Error seeding database:', error);
        throw error;
    }
};

module.exports = { seedDatabase };
