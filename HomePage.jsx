// src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { useAllergy } from '../context/AllergyContext';
import { fetchMenu } from '../api/apiService';
import AllergenPicker from '../components/AllergenPicker';
import MenuItemCard from '../components/MenuItemCard';
import SearchAndFilter from '../components/SearchAndFilter';
import Spinner from '../components/Spinner';

const HomePage = () => {
    // Get the global state of allergens the user wants to avoid
    const { avoidedAllergenIds } = useAllergy();

    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);
    const [categories, setCategories] = useState([]);

    // This useEffect is the heart of the dynamic filtering
    useEffect(() => {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams();
        
        if (avoidedAllergenIds.length > 0) {
            params.append('avoid', avoidedAllergenIds.join(','));
        }
        
        if (searchTerm) {
            params.append('search', searchTerm);
        }
        
        if (selectedCategory !== 'All') {
            params.append('category', selectedCategory);
        }
        
        if (showFeaturedOnly) {
            params.append('featured', 'true');
        }

        fetchMenu(params.toString())
            .then(response => {
                setMenuItems(response.data);
                
                // Extract unique categories for filter dropdown
                const uniqueCategories = [...new Set(response.data.map(item => item.category))];
                setCategories(uniqueCategories);
                
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching menu:", err);
                setError("Failed to load menu. Please check the backend connection.");
                setLoading(false);
            });
    }, [avoidedAllergenIds, searchTerm, selectedCategory, showFeaturedOnly]);

    const handleSearch = (term) => {
        setSearchTerm(term);
    };

    const handleCategoryFilter = (category) => {
        setSelectedCategory(category);
    };

    const handleFeaturedFilter = (featured) => {
        setShowFeaturedOnly(featured);
    };

    // Calculate statistics
    const safeItems = menuItems.filter(item => item.allergens.length === 0).length;
    const dangerousItems = menuItems.filter(item => item.allergens.length >= 2).length;
    const featuredItems = menuItems.filter(item => item.is_featured).length;

    return (
        <div className="container home-page">
            {/* Hero Section */}
            <div className="hero-section">
                <h1 className="hero-title">🍽️ Food Allergy Awareness Menu</h1>
                <p className="hero-subtitle">
                    Browse our menu safely with allergen filtering. 
                    Select allergens you need to avoid and see only safe options.
                </p>
            </div>

            {/* Search and Filter Section */}
            <SearchAndFilter
                onSearch={handleSearch}
                onCategoryFilter={handleCategoryFilter}
                onFeaturedFilter={handleFeaturedFilter}
                categories={categories}
            />

            {/* Allergen Filter Section */}
            <AllergenPicker />

            {/* Menu Statistics */}
            <div className="menu-stats">
                <div className="stat-item">
                    <span className="stat-number">{menuItems.length}</span>
                    <span className="stat-label">Total Items</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number safe">{safeItems}</span>
                    <span className="stat-label">Safe Items</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number dangerous">{dangerousItems}</span>
                    <span className="stat-label">High Risk Items</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number featured">{featuredItems}</span>
                    <span className="stat-label">Featured Items</span>
                </div>
            </div>

            {/* Menu Items Section */}
            <div className="menu-section">
                <h2 className="section-title">
                    {menuItems.length > 0 ? `Menu Items (${menuItems.length})` : 'No Items Found'}
                </h2>
                
                {error && <div className="error-message">{error}</div>}

                {loading ? (
                    <Spinner />
                ) : (
                    <div className="menu-grid">
                        {menuItems.length > 0 ? (
                            menuItems.map(item => (
                                <MenuItemCard key={item._id} item={item} />
                            ))
                        ) : (
                            <div className="no-items-message">
                                <div className="no-items-icon">🔍</div>
                                <h3>No items found</h3>
                                <p>
                                    No menu items match your current filters. 
                                    Try adjusting your search terms or allergen filters.
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default HomePage;