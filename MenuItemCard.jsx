// src/components/MenuItemCard.jsx
import React from 'react';
import { useAllergy } from '../context/AllergyContext';

const MenuItemCard = ({ item }) => {
    const { avoidedAllergenIds, toggleAllergen } = useAllergy();

    // Logic for checking conflicts
    const conflictingAllergens = item.allergens.filter(allergen =>
        avoidedAllergenIds.includes(allergen._id)
    );

    const isSafe = conflictingAllergens.length === 0;
    const isDangerous = item.allergens.length >= 2;
    const allergenCount = item.allergens.length;

    return (
        <div className={`menu-item-card ${isSafe ? 'safe' : 'unsafe'} ${isDangerous ? 'dangerous' : ''}`}>
            {/* Featured Badge */}
            {item.is_featured && (
                <div className="featured-badge">⭐ Featured</div>
            )}

            {/* Item Image */}
            <div className="item-image-container">
                <img
                    src={item.image_url}
                    alt={item.name}
                    className="item-image"
                    loading="lazy"
                />
                <div className="item-category">{item.category}</div>
            </div>

            <div className="item-content">
                <div className="item-header">
                    <h4 className="item-name">{item.name}</h4>
                    <div className="item-price">{item.price.toFixed(2)}</div>
                </div>

                <p className="item-description">{item.description}</p>

                {/* Preparation Time */}
                <div className="preparation-time">
                    ⏱️ {item.preparation_time} min
                </div>

                {/* Safety Badge */}
                <div className="allergy-tagging-section">
                    {isSafe ? (
                        <div className="safety-badge safe-badge">
                            ✅ SAFE - No allergens from your filter list
                        </div>
                    ) : (
                        <div className="safety-badge danger-badge">
                            🚫 CONTAINS: {conflictingAllergens.map(a => `${a.icon_class} ${a.name}`).join(', ')}
                        </div>
                    )}
                </div>

                {/* Allergen Tags */}
                {item.allergens.length > 0 && (
                    <div className="item-allergens">
                        <div className="allergen-label">Contains:</div>
                        <div className="allergen-tags">
                            {item.allergens.map(allergen => (
                                <span
                                    key={allergen._id}
                                    className={`allergen-tag ${conflictingAllergens.some(ca => ca._id === allergen._id) ? 'conflicting' : ''}`}
                                    title={(avoidedAllergenIds.includes(allergen._id) ? 'Remove filter: ' : 'Hide items with ') + allergen.name}
                                    onClick={() => toggleAllergen(allergen._id)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleAllergen(allergen._id); }}
                                >
                                    {allergen.icon_class} {allergen.name}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Allergen Count Indicator */}
                <div className="allergen-count-indicator">
                    {allergenCount === 0 ? (
                        <span className="count-safe">🟢 Allergen-Free</span>
                    ) : allergenCount === 1 ? (
                        <span className="count-single">🟡 1 Allergen</span>
                    ) : (
                        <span className="count-dangerous">🔴 {allergenCount} Allergens</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MenuItemCard;