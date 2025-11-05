// src/pages/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import {
    createMenuItem,
    fetchAllergens,
    createAllergen,
    fetchAllMenuItems,
    updateMenuItem,
    deleteMenuItem,
    updateAllergen,
    deleteAllergen
} from '../api/apiService';
import LoginForm from '../components/LoginForm';

const AdminDashboard = () => {
    // Authentication state
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Data state
    const [menuItems, setMenuItems] = useState([]);
    const [allergens, setAllergens] = useState([]);
    const [loading, setLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');

    // Form state
    const [newItem, setNewItem] = useState({
        name: '',
        description: '',
        price: '',
        category: 'Main Course',
        image_url: '',
        allergens: [],
        is_featured: false,
        preparation_time: 15
    });
    const [newAllergen, setNewAllergen] = useState({
        name: '',
        icon_class: '',
        description: '',
        severity_level: 'Medium'
    });
    const [editingItem, setEditingItem] = useState(null);
    const [editingAllergen, setEditingAllergen] = useState(null);

    // Check authentication on mount
    useEffect(() => {
        const token = localStorage.getItem('authToken');
        if (token) {
            setIsAuthenticated(true);
            loadData();
        }
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [menuRes, allergenRes] = await Promise.all([
                fetchAllMenuItems(),
                fetchAllergens()
            ]);
            setMenuItems(menuRes.data);
            setAllergens(allergenRes.data);
        } catch (error) {
            setStatusMessage('Error loading data: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleLoginSuccess = async (user) => {
        setIsAuthenticated(true);
        setStatusMessage('Login successful! Welcome to the admin dashboard.');
        await loadData();
    };

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        setIsAuthenticated(false);
        setMenuItems([]);
        setAllergens([]);
        setStatusMessage('Logged out successfully');
    };

    const handleMenuChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (type === 'checkbox') {
            if (name === 'is_featured') {
                setNewItem(prev => ({ ...prev, is_featured: checked }));
            } else if (name === 'allergens') {
                const allergenId = value;
                setNewItem(prev => ({
                    ...prev,
                    allergens: checked
                        ? [...prev.allergens, allergenId]
                        : prev.allergens.filter(id => id !== allergenId)
                }));
            }
        } else {
            setNewItem(prev => ({
                ...prev,
                [name]: type === 'number' ? parseFloat(value) : value
            }));
        }
    };

    const handleMenuSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingItem) {
                await updateMenuItem(editingItem._id, newItem);
                setStatusMessage(`Successfully updated menu item: ${newItem.name}`);
                setEditingItem(null);
            } else {
                await createMenuItem(newItem);
                setStatusMessage(`Successfully created menu item: ${newItem.name}`);
            }
            await loadData();
            resetMenuForm();
        } catch (error) {
            setStatusMessage(`Error: ${error.response?.data?.message || 'Server error'}`);
        }
    };

    const handleAllergenSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingAllergen) {
                await updateAllergen(editingAllergen._id, newAllergen);
                setStatusMessage(`Successfully updated allergen: ${newAllergen.name}`);
                setEditingAllergen(null);
            } else {
                await createAllergen(newAllergen);
                setStatusMessage(`Successfully created allergen: ${newAllergen.name}`);
            }
            await loadData();
            resetAllergenForm();
        } catch (error) {
            setStatusMessage(`Error: ${error.response?.data?.message || 'Server error'}`);
        }
    };

    const resetMenuForm = () => {
        setNewItem({
            name: '',
            description: '',
            price: '',
            category: 'Main Course',
            image_url: '',
            allergens: [],
            is_featured: false,
            preparation_time: 15
        });
    };

    const resetAllergenForm = () => {
        setNewAllergen({
            name: '',
            icon_class: '',
            description: '',
            severity_level: 'Medium'
        });
    };

    const editMenuItem = (item) => {
        setEditingItem(item);
        setNewItem({
            name: item.name,
            description: item.description,
            price: item.price,
            category: item.category,
            image_url: item.image_url || '',
            allergens: item.allergens.map(a => a._id),
            is_featured: item.is_featured || false,
            preparation_time: item.preparation_time || 15
        });
    };

    const editAllergen = (allergen) => {
        setEditingAllergen(allergen);
        setNewAllergen({
            name: allergen.name,
            icon_class: allergen.icon_class,
            description: allergen.description || '',
            severity_level: allergen.severity_level || 'Medium'
        });
    };

    const deleteMenuItemHandler = async (id) => {
        if (window.confirm('Are you sure you want to delete this menu item?')) {
            try {
                await deleteMenuItem(id);
                setStatusMessage('Menu item deleted successfully');
                await loadData();
            } catch (error) {
                setStatusMessage(`Error deleting menu item: ${error.response?.data?.message || 'Server error'}`);
            }
        }
    };

    const deleteAllergenHandler = async (id) => {
        if (window.confirm('Are you sure you want to delete this allergen?')) {
            try {
                await deleteAllergen(id);
                setStatusMessage('Allergen deleted successfully');
                await loadData();
            } catch (error) {
                setStatusMessage(`Error deleting allergen: ${error.response?.data?.message || 'Server error'}`);
            }
        }
    };

    // Authentication form
    if (!isAuthenticated) {
        return (
            <LoginForm
                onLoginSuccess={handleLoginSuccess}
                onSwitchToRegister={() => { }} // Not needed since LoginForm handles this internally
            />
        );
    }

    // Main admin dashboard
    return (
        <div className="container admin-dashboard">
            <div className="admin-header">
                <h1>🛠️ Admin Dashboard</h1>
                <button onClick={handleLogout} className="btn btn-danger">Logout</button>
            </div>

            {statusMessage && (
                <div className={`status-message ${statusMessage.includes('Error') ? 'error' : 'success'}`}>
                    {statusMessage}
                </div>
            )}

            {loading && <div className="loading-spinner">Loading...</div>}

            {/* Statistics */}
            <div className="admin-stats">
                <div className="stat-card">
                    <h3>{menuItems.length}</h3>
                    <p>Total Menu Items</p>
                </div>
                <div className="stat-card">
                    <h3>{allergens.length}</h3>
                    <p>Total Allergens</p>
                </div>
                <div className="stat-card">
                    <h3>{menuItems.filter(item => item.is_featured).length}</h3>
                    <p>Featured Items</p>
                </div>
            </div>

            {/* Menu Item Management */}
            <div className="admin-form-card">
                <h3>{editingItem ? 'Edit Menu Item' : 'Add New Menu Item'} 🍽️</h3>
                <form onSubmit={handleMenuSubmit}>
                    <div className="form-row">
                        <input
                            name="name"
                            placeholder="Dish Name"
                            value={newItem.name}
                            onChange={handleMenuChange}
                            required
                        />
                        <input
                            name="price"
                            type="number"
                            step="0.01"
                            placeholder="Price"
                            value={newItem.price}
                            onChange={handleMenuChange}
                            required
                        />
                    </div>

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={newItem.description}
                        onChange={handleMenuChange}
                        required
                    />

                    <div className="form-row">
                        <select
                            name="category"
                            value={newItem.category}
                            onChange={handleMenuChange}
                        >
                            <option value="Breakfast">Breakfast</option>
                            <option value="Lunch">Lunch</option>
                            <option value="Dinner">Dinner</option>
                            <option value="Dessert">Dessert</option>
                            <option value="Drinks">Drinks</option>
                            <option value="Appetizer">Appetizer</option>
                            <option value="Main Course">Main Course</option>
                            <option value="Side Dish">Side Dish</option>
                        </select>

                        <input
                            name="preparation_time"
                            type="number"
                            placeholder="Prep Time (min)"
                            value={newItem.preparation_time}
                            onChange={handleMenuChange}
                        />
                    </div>

                    <input
                        name="image_url"
                        placeholder="Image URL"
                        value={newItem.image_url}
                        onChange={handleMenuChange}
                    />

                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="is_featured"
                            checked={newItem.is_featured}
                            onChange={handleMenuChange}
                        />
                        <span>Featured Item</span>
                    </label>

                    <div className="allergen-tagging-admin">
                        <h4>Allergen Tags:</h4>
                        <div className="allergen-checkboxes">
                            {allergens.map(allergen => (
                                <label key={allergen._id} className="allergen-checkbox-label">
                                    <input
                                        type="checkbox"
                                        name="allergens"
                                        value={allergen._id}
                                        checked={newItem.allergens.includes(allergen._id)}
                                        onChange={handleMenuChange}
                                    />
                                    <span className="allergen-checkbox-text">
                                        {allergen.icon_class} {allergen.name}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary">
                            {editingItem ? 'Update Item' : 'Create Item'}
                        </button>
                        {editingItem && (
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => {
                                    setEditingItem(null);
                                    resetMenuForm();
                                }}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Allergen Management */}
            <div className="admin-form-card">
                <h3>{editingAllergen ? 'Edit Allergen' : 'Add New Allergen'} 🏷️</h3>
                <form onSubmit={handleAllergenSubmit}>
                    <div className="form-row">
                        <input
                            name="name"
                            placeholder="Allergen Name"
                            value={newAllergen.name}
                            onChange={(e) => setNewAllergen({ ...newAllergen, name: e.target.value })}
                            required
                        />
                        <input
                            name="icon_class"
                            placeholder="Icon (e.g., 🥜)"
                            value={newAllergen.icon_class}
                            onChange={(e) => setNewAllergen({ ...newAllergen, icon_class: e.target.value })}
                        />
                    </div>

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={newAllergen.description}
                        onChange={(e) => setNewAllergen({ ...newAllergen, description: e.target.value })}
                    />

                    <select
                        name="severity_level"
                        value={newAllergen.severity_level}
                        onChange={(e) => setNewAllergen({ ...newAllergen, severity_level: e.target.value })}
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        <option value="Critical">Critical</option>
                    </select>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary">
                            {editingAllergen ? 'Update Allergen' : 'Create Allergen'}
                        </button>
                        {editingAllergen && (
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => {
                                    setEditingAllergen(null);
                                    resetAllergenForm();
                                }}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Menu Items List */}
            <div className="admin-form-card">
                <h3>Menu Items ({menuItems.length})</h3>
                <div className="items-list">
                    {menuItems.map(item => (
                        <div key={item._id} className="item-row">
                            <div className="item-info">
                                <h4>{item.name}</h4>
                                <p>{item.description}</p>
                                <div className="item-meta">
                                    <span className="price">{item.price}</span>
                                    <span className="category">{item.category}</span>
                                    {item.is_featured && <span className="featured">⭐ Featured</span>}
                                </div>
                                <div className="allergen-list">
                                    {item.allergens.map(allergen => (
                                        <span key={allergen._id} className="allergen-tag">
                                            {allergen.icon_class} {allergen.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="item-actions">
                                <button
                                    onClick={() => editMenuItem(item)}
                                    className="btn btn-sm btn-primary"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => deleteMenuItemHandler(item._id)}
                                    className="btn btn-sm btn-danger"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Allergens List */}
            <div className="admin-form-card">
                <h3>Allergens ({allergens.length})</h3>
                <div className="allergens-list">
                    {allergens.map(allergen => (
                        <div key={allergen._id} className="allergen-row">
                            <div className="allergen-info">
                                <h4>{allergen.icon_class} {allergen.name}</h4>
                                <p>{allergen.description}</p>
                                <span className={`severity severity-${allergen.severity_level.toLowerCase()}`}>
                                    {allergen.severity_level}
                                </span>
                            </div>
                            <div className="allergen-actions">
                                <button
                                    onClick={() => editAllergen(allergen)}
                                    className="btn btn-sm btn-primary"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => deleteAllergenHandler(allergen._id)}
                                    className="btn btn-sm btn-danger"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;