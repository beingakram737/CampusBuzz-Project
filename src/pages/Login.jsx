// File: client/src/pages/Login.jsx (Complete Code with Form Rendering)

import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios'; 

const API_URL = 'http://localhost:8000/api/auth';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    
    const { login, user, loading } = useContext(AuthContext); 
    const navigate = useNavigate();

    // 1. Redirect Logic
    useEffect(() => {
        if (user && !loading) { 
            if (user.role === 'admin') {
                navigate('/admin/dashboard', { replace: true });
            } else {
                navigate('/events', { replace: true });
            }
        }
    }, [user, loading, navigate]); 

    // 2. Form Submission Logic
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Frontend validation
        if (!email.trim() || !password.trim()) {
            setError('Please enter both email and password.');
            return; 
        }
        
        try {
            // AuthContext ke login function ko call karein
            const result = await login(email, password);
            
            if (!result.success) {
                // Agar login fail hua, toh error dikhao
                setError(result.message);
                return;
            }
            // Success hone par, useEffect hook handle karega

        } catch (err) {
            setError('An unexpected error occurred. Check server connection.');
        }
    };
    
    // Agar loading true hai toh kuch return na karein
    if (loading) {
        // Yahan aap loader dikha sakte hain (AuthContext mein bhi loader hai)
        return null; 
    }

    // --- Component Render (FORM WAPAS ADD KIYA GAYA) ---
    return (
        <div className="login-container">
            <h2>User Login</h2>
            <form onSubmit={handleSubmit} className="login-form">
                
                {/* Error Message */}
                {error && <div className="error-message">{error}</div>}

                {/* Email Field */}
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                {/* Password Field */}
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                {/* Submit Button */}
                <button type="submit">
                    Login
                </button>
            </form>
            
            <p style={{ marginTop: '20px' }}>
                Don't have an account? 
                <Link to="/signup" style={{ color: '#1890ff', fontWeight: 'bold', marginLeft: '5px' }}>
                    Register here
                </Link>
            </p>
        </div>
    );
};

export default Login;