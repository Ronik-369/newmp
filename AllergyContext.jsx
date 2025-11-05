// src/context/AllergyContext.jsx
import React, { createContext, useState, useContext } from 'react';

const AllergyContext = createContext();

// Custom hook to easily use the context in any component
export const useAllergy = () => useContext(AllergyContext);

export const AllergyProvider = ({ children }) => {
    // State to hold the IDs of allergens the user WANTS TO AVOID
    const [avoidedAllergenIds, setAvoidedAllergenIds] = useState([]);

    /**
     * Toggles an allergen ID in the avoidance list.
     * @param {string} allergenId - The MongoDB ID of the allergen.
     */
    const toggleAllergen = (allergenId) => {
        setAvoidedAllergenIds(prev =>
            prev.includes(allergenId)
                ? prev.filter(id => id !== allergenId) // Remove (unselect)
                : [...prev, allergenId] // Add (select)
        );
    };

    /**
     * Clears all allergen filters
     */
    const clearAllFilters = () => {
        setAvoidedAllergenIds([]);
    };

    /**
     * Adds multiple allergens to the avoidance list
     * @param {string[]} allergenIds - Array of allergen IDs to avoid
     */
    const setMultipleAllergens = (allergenIds) => {
        setAvoidedAllergenIds(allergenIds);
    };

    return (
        <AllergyContext.Provider value={{ 
            avoidedAllergenIds, 
            toggleAllergen, 
            clearAllFilters, 
            setMultipleAllergens 
        }}>
            {children}
        </AllergyContext.Provider>
    );
};