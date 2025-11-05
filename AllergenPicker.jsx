// src/components/AllergenPicker.jsx
import React, { useState, useEffect } from 'react';
import { useAllergy } from '../context/AllergyContext';
import { fetchAllergens } from '../api/apiService';

const AllergenPicker = () => {
    const { avoidedAllergenIds, toggleAllergen, clearAllFilters } = useAllergy();
    const [allergens, setAllergens] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchAllergens()
            .then(response => {
                setAllergens(response.data);
                setLoading(false);
            })
            .catch(err => {
                setError("Failed to load allergen list.");
                setLoading(false);
            });
    }, []);

    if (loading) return (
        <div className="allergen-picker-container">
            <div className="loading-spinner">Loading Allergens...</div>
        </div>
    );
    
    if (error) return (
        <div className="allergen-picker-container">
            <div className="error-message" style={{color: 'var(--color-danger)'}}>{error}</div>
        </div>
    );

    return (
        <div className="allergen-picker-container">
            <div className="picker-header">
                <h3>⚠️ Select Allergens to Avoid</h3>
                <p className="picker-subtitle">Click on allergens you need to avoid. Safe dishes will be highlighted in green.</p>
            </div>
            
            <div className="allergen-tags">
                {allergens.map(allergen => {
                    const isAvoiding = avoidedAllergenIds.includes(allergen._id);
                    return (
                        <button
                            key={allergen._id}
                            className={`allergen-tag-btn ${isAvoiding ? 'avoiding' : ''}`}
                            onClick={() => toggleAllergen(allergen._id)}
                            title={`Click to ${isAvoiding ? 'stop avoiding' : 'start avoiding'} ${allergen.name}`}
                        >
                            <span className="allergen-icon">{allergen.icon_class}</span>
                            <span className="allergen-name">{allergen.name}</span>
                        </button>
                    );
                })}
            </div>
            
            <div className="filter-controls">
                <div className="filter-summary">
                    {avoidedAllergenIds.length > 0 ? (
                        <>
                            <span className="active-filters">
                                🚫 {avoidedAllergenIds.length} filter{avoidedAllergenIds.length !== 1 ? 's' : ''} active
                            </span>
                            <button 
                                className="clear-filters-btn"
                                onClick={clearAllFilters}
                                title="Clear all filters"
                            >
                                Clear All
                            </button>
                        </>
                    ) : (
                        <span className="no-filters">✅ No filters active - showing all items</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AllergenPicker;