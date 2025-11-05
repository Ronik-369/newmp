// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import CustomerLogin from './pages/CustomerLogin.jsx';

function App() {
    return (
        <>
            <Header />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/login" element={<CustomerLogin />} />
                    {/* Add a NotFound page later */}
                </Routes>
            </main>
        </>
    );
}

export default App;