// File: client/src/pages/admin/CreateEvent.jsx (Styling and Logic Update)

import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const API_URL = 'http://localhost:8000/api/events';

const CreateEvent = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        organizer: user?.name || '', // Default organizer to admin's name
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    // --- Input Change Handler ---
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // --- Form Validation ---
    const validateForm = () => {
        const { title, description, date, location, organizer } = formData;
        if (!title.trim() || !description.trim() || !date.trim() || !location.trim() || !organizer.trim()) {
            setError('All fields are required.');
            return false;
        }

        // Optional: Check if the date is in the future
        if (new Date(date) < new Date()) {
            setError('The event date must be in the future.');
            return false;
        }

        setError(null);
        return true;
    };


    // --- Form Submission Handler ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`, // Token required for POST (Admin only)
                },
            };
            
            await axios.post(API_URL, formData, config);
            
            setSuccess(true);
            
            // Success hone par 1.5 seconds baad Admin Dashboard par redirect karein
            setTimeout(() => {
                navigate('/admin/dashboard'); 
            }, 1500);

        } catch (err) {
            console.error("❌ Event Creation Failed:", err);
            const errorMessage = err.response?.data?.message 
                                 ? err.response.data.message 
                                 : 'Failed to create event. Check if you are logged in as admin.';
            setError(errorMessage);
            setLoading(false);
        }
    };

    // --- Component Render ---
    return (
        <div className="login-container"> 
            <form onSubmit={handleSubmit} className="login-form">
                <h2 style={{ textAlign: 'center', marginBottom: '30px', borderBottom: 'none' }}>🚀 Create New Event</h2>
                
                {/* Title */}
                <div className="form-group">
                    <label htmlFor="title">Event Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                
                {/* Organizer (Admin Name) */}
                <div className="form-group">
                    <label htmlFor="organizer">Organizer Name</label>
                    <input
                        type="text"
                        id="organizer"
                        name="organizer"
                        value={formData.organizer}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Date and Time */}
                <div className="form-group">
                    <label htmlFor="date">Date & Time</label>
                    <input
                        type="datetime-local"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                    />
                </div>
                
                {/* Location */}
                <div className="form-group">
                    <label htmlFor="location">Location</label>
                    <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Description */}
                <div className="form-group">
                    <label htmlFor="description">Detailed Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        rows="5"
                        // Inline style to match form-group input style
                        style={{ width: '100%', padding: '12px', border: '1px solid #d9d9d9', borderRadius: '6px', fontSize: '16px', resize: 'vertical' }}
                    ></textarea>
                </div>
                
                {/* Messages (Error/Success) */}
                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                {success && (
                    <div style={{ backgroundColor: '#f6ffed', color: '#52c41a', border: '1px solid #b7eb8f', padding: '12px', borderRadius: '6px', marginBottom: '20px', textAlign: 'center', fontWeight: '500' }}>
                        ✅ Event created successfully! Redirecting...
                    </div>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading || success}
                    // Loading state mein button ka color change
                    style={{ backgroundColor: loading ? '#91d5ff' : '#1890ff' }}
                >
                    {loading ? 'Creating Event...' : 'Create Event'}
                </button>

                <div style={{ textAlign: 'center', marginTop: '15px' }}>
                    <button type="button" onClick={() => navigate('/admin/dashboard')} style={{ background: 'none', border: 'none', color: '#1890ff', cursor: 'pointer', fontSize: '0.9em' }}>
                        Cancel and go back to Dashboard
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateEvent;