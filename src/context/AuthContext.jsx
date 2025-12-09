// File: client/src/context/AuthContext.jsx (FINAL UPDATED)

import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

// 1. Context Object Create Karein
export const AuthContext = createContext();

// Server ka Base URL
const API_URL = 'http://localhost:8000/api/auth';

// --- Helper: Standardize User Data ---
// Yeh function user data ko process karta hai, khaaskar _id ko string mein convert karta hai
const standardizeUser = (userData) => {
    if (userData && userData._id) {
        // 🚀 CRITICAL FIX: Ensure _id is a string for consistent comparison in the app
        return {
            ...userData,
            _id: String(userData._id) 
        };
    }
    return userData;
};


// 2. Context Provider Component
export const AuthProvider = ({ children }) => {
    
    // Initial state Local Storage se load karein aur turant standardize karein
    const initialUser = JSON.parse(localStorage.getItem('user'));
    // Local storage se load hote hi user ko standardize kar denge
    const [user, setUser] = useState(standardizeUser(initialUser) || null); 
    
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [loading, setLoading] = useState(true); 

    // --- Helper Function to Update State and Local Storage ---
    const updateAuthState = (userData, tokenData) => {
        
        const standardizedUser = standardizeUser(userData); // 🚀 Standardization applied here!

        setUser(standardizedUser);
        setToken(tokenData);
        
        if (standardizedUser && tokenData) {
            // Local Storage mein bhi standardized user ko store karein
            localStorage.setItem('user', JSON.stringify(standardizedUser)); 
            localStorage.setItem('token', tokenData);
        } else {
            // Logout / Reset
            localStorage.removeItem('user');
            localStorage.removeItem('token');
        }
    };

    // --- Login Function ---
    const login = async (email, password) => {
        try {
            setLoading(true);
            const res = await axios.post(`${API_URL}/login`, { email, password });
            
            const { user: userData, token: tokenData } = res.data;
            
            // State aur Local Storage update karein (standardization updateAuthState ke andar hogi)
            updateAuthState(userData, tokenData); 
            
            setLoading(false);
            return { success: true };
        } catch (error) {
            setLoading(false);
            const errorMessage = error.response?.data?.error || 'Login failed. Please try again.';
            return { success: false, message: errorMessage };
        }
    };

    // --- Logout Function ---
    const logout = () => {
        updateAuthState(null, null);
    };

    // Initial check: Runs once to set loading to false after state is loaded from localStorage
    useEffect(() => {
        // Yeh ensure karta hai ki initial load complete ho gaya hai
        setLoading(false); 
    }, []);


    // 3. Context Values Provide Karein
    const contextValue = {
        user,
        token,
        loading,
        role: user ? user.role : null,
        login,
        logout,
    };

    // Agar initial loading ho rahi hai, toh loader dikhayein
    if (loading) {
        return <div>Loading authentication...</div>;
    }

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};