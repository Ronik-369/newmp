// src/components/SearchAndFilter.jsx
import React, { useState } from 'react';

const SearchAndFilter = ({ onSearch, onCategoryFilter, onFeaturedFilter, categories = [] }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        onSearch(value);
    };

    const handleCategoryChange = (e) => {
        const value = e.target.value;
        setSelectedCategory(value);
        onCategoryFilter(value);
    };

    const handleFeaturedToggle = (e) => {
        const value = e.target.checked;
        setShowFeaturedOnly(value);
        onFeaturedFilter(value);
    };

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedCategory('All');
        setShowFeaturedOnly(false);
        onSearch('');
        onCategoryFilter('All');
        onFeaturedFilter(false);
    };

    return (
        <div className="search-filter-container">
            <div className="search-section">
                <div className="search-input-container">
                    <input
                        type="text"
                        placeholder="🔍 Search dishes by name or description..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="search-input"
                    />
                </div>
            </div>

            <div className="filter-section">
                <div className="filter-group">
                    <label htmlFor="category-filter" className="filter-label">
                        📂 Category:
                    </label>
                    <select
                        id="category-filter"
                        value={selectedCategory}
                        onChange={handleCategoryChange}
                        className="category-select"
                    >
                        <option value="All">All Categories</option>
                        {categories.map(category => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={showFeaturedOnly}
                            onChange={handleFeaturedToggle}
                            className="featured-checkbox"
                        />
                        <span className="checkbox-text">⭐ Featured Only</span>
                    </label>
                </div>

                <button 
                    className="clear-filters-btn"
                    onClick={clearFilters}
                    title="Clear all search and filter options"
                >
                    🗑️ Clear All
                </button>
            </div>

            {(searchTerm || selectedCategory !== 'All' || showFeaturedOnly) && (
                <div className="active-filters-display">
                    <span className="active-filters-label">Active Filters:</span>
                    {searchTerm && <span className="filter-chip">Search: "{searchTerm}"</span>}
                    {selectedCategory !== 'All' && <span className="filter-chip">Category: {selectedCategory}</span>}
                    {showFeaturedOnly && <span className="filter-chip">Featured Only</span>}
                </div>
            )}
        </div>
    );
};

export default SearchAndFilter;

