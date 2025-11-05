// src/components/Header.jsx
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const stored = localStorage.getItem('user');
        if (stored) {
            try { setUser(JSON.parse(stored)); } catch { setUser(null); }
        } else {
            setUser(null);
        }
    }, []);

    const logout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        setUser(null);
        navigate('/');
    };

    return (
        <header className="header-container">
            <div className="container header-content">
                <Link to="/" className="site-title">
                    🍽️ AllergyTag Pro
                </Link>
                <nav className="nav-links">
                    <Link to="/" className="nav-link">Menu</Link>
                    <Link to="/admin" className="nav-link admin-link">Admin</Link>
                    {user ? (
                        <>
                            <span className="nav-link user-name">Hi, {user.username || user.email}</span>
                            <button className="nav-link btn-link" onClick={logout}>Logout</button>
                        </>
                    ) : (
                        <Link to="/login" className="nav-link">Login</Link>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;