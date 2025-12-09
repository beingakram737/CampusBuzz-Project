// File: client/src/pages/Signup.jsx

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const API_URL = 'http://localhost:8000/api/auth';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');

        if (!name || !email || !password) {
            setError('Please fill in all fields.');
            return;
        }

        try {
            const res = await axios.post(`${API_URL}/signup`, { name, email, password });
            
            // Registration successful
            setSuccessMsg('Registration successful! Redirecting to login...');
            
            // 2 second baad login page par bhej dein
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (err) {
            // Backend se aane wala error message
            const errorMessage = err.response?.data?.error || 'Registration failed. Please try again.';
            setError(errorMessage);
        }
    };

    return (
        <div className="login-container"> {/* Same CSS class reuse karein */}
            <h2>New User Registration</h2>
            <form onSubmit={handleSubmit} className="login-form">
                
                {/* Success Message */}
                {successMsg && <div className="success-message">{successMsg}</div>}
                
                {/* Error Message */}
                {error && <div className="error-message">{error}</div>}

                {/* Name Field */}
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                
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
                    Register
                </button>
            </form>
            
            <p style={{ marginTop: '20px' }}>
                Already have an account? <Link to="/login" style={{ color: '#1890ff' }}>Login here</Link>
            </p>
        </div>
    );
};

export default Signup;