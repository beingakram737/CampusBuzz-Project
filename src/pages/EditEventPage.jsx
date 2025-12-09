// File: client/src/pages/EditEventPage.jsx (Updated with Token & API Paths)

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Edit, Loader2, CheckCircle } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000/api/events'; // Base URL define kiya

const EditEventPage = () => {
    const { id } = useParams(); // URL se Event ID nikalna
    const navigate = useNavigate();
    
    // 🚀 FIX 1: Token ko localStorage se nikalna
    const token = localStorage.getItem('token');

    // State for form data (initial values empty hain)
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        organizer: ''
    });

    const [loading, setLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);
    const [fetchError, setFetchError] = useState(null);
    const [updateError, setUpdateError] = useState(null);
    const [success, setSuccess] = useState(false);

    // --- 1. Data Fetching (Mount hone par) ---
    useEffect(() => {
        const fetchEvent = async () => {
            if (!token) {
                setFetchError('Authentication required. Please log in as Admin.');
                setLoading(false);
                return navigate('/login');
            }
            
            try {
                // 🚀 FIX 2: GET Request mein full API URL aur Token use kiya
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                };
                
                const response = await axios.get(`${API_BASE_URL}/${id}`, config);
                const eventData = response.data.data;

                // MongoDB date string ko HTML input type="datetime-local" ke liye format karna
                const formattedDate = new Date(eventData.date)
                    .toISOString()
                    .slice(0, 16); 

                setFormData({
                    title: eventData.title,
                    description: eventData.description,
                    date: formattedDate,
                    location: eventData.location,
                    organizer: eventData.organizer
                });
                setLoading(false);
            } catch (err) {
                console.error("Error fetching event for edit:", err);
                setFetchError('Could not load event details. Check ID or server status.');
                setLoading(false);
            }
        };

        fetchEvent();
    }, [id, token, navigate]); // Dependencies mein token aur navigate add kiye

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // --- 2. Form Submission (PUT Request) ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsUpdating(true);
        setUpdateError(null);
        setSuccess(false);

        try {
            // 🚀 FIX 3: PUT Request mein full API URL, Token aur Content-Type use kiya
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
            };
            
            const response = await axios.put(`${API_BASE_URL}/${id}`, formData, config);
            
            console.log("✅ Event Update Success:", response.data.data);
            setSuccess(true);
            
            // Success hone par Admin Dashboard par redirect karna (Ya Event Detail Page par, jaisa aap chahein)
            setTimeout(() => {
                navigate('/admin/dashboard'); // Admin Dashboard par redirect kiya
            }, 1500);

        } catch (err) {
            console.error("❌ Event Update Failed:", err);
            const errorMessage = err.response?.data?.message 
                                 ? err.response.data.message 
                                 : 'Failed to update event. Check your inputs or server logs.';
            setUpdateError(errorMessage);
            setIsUpdating(false);
        }
    };

    // --- Loading and Error States ---
    if (loading) {
        return (
            <div className="text-center py-20 min-h-[calc(100vh-80px)]">
                <Loader2 size={32} className="text-primary mx-auto animate-spin mb-3" />
                <p className="text-xl text-gray-400">Loading event data...</p>
            </div>
        );
    }

    if (fetchError) {
        return (
            <div className="text-center py-20 min-h-[calc(100vh-80px)]">
                <Edit size={32} className="text-red-500 mx-auto mb-3" />
                <h2 className="text-2xl font-bold text-red-500">Error Loading Event!</h2>
                <p className="text-lg text-gray-400 mt-2">{fetchError}</p>
                <button onClick={() => navigate('/admin/dashboard')} className="mt-6 text-primary hover:underline">
                    Go to Admin Dashboard
                </button>
            </div>
        );
    }
    
    // --- Render Form (Tailwind/Framer Motion Styling ke saath) ---
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="pt-10 pb-20 px-4 max-w-3xl mx-auto min-h-[calc(100vh-80px)]"
        >
            <header className="text-center mb-10">
                <Edit size={36} className="text-secondary mx-auto mb-3" />
                <h1 className="text-4xl font-extrabold text-white">Edit Event: {formData.title}</h1>
                <p className="mt-2 text-gray-400">Make changes to the event details below.</p>
            </header>

            <form onSubmit={handleSubmit} className="p-8 bg-cardBg rounded-xl shadow-2xl border border-white/10 space-y-6">
                
                {/* ... (Form Fields: Title, Organizer, Date, Location, Description - Jaise aapne provide kiya tha) ... */}

                {/* Title */}
                <div className="space-y-2">
                    <label htmlFor="title" className="text-gray-300 font-semibold">Event Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg bg-inputBg border border-white/10 focus:border-primary transition-colors text-white"
                    />
                </div>
                
                {/* Organizer */}
                <div className="space-y-2">
                    <label htmlFor="organizer" className="text-gray-300 font-semibold">Organizer Name</label>
                    <input
                        type="text"
                        id="organizer"
                        name="organizer"
                        value={formData.organizer}
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg bg-inputBg border border-white/10 focus:border-primary transition-colors text-white"
                    />
                </div>

                {/* Date & Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Date */}
                    <div className="space-y-2">
                        <label htmlFor="date" className="text-gray-300 font-semibold flex items-center gap-2">
                            <Calendar size={18} className="text-secondary" /> Date & Time
                        </label>
                        <input
                            type="datetime-local"
                            id="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                            className="w-full p-3 rounded-lg bg-inputBg border border-white/10 focus:border-primary transition-colors text-gray-900" // Text color fix kiya
                        />
                    </div>
                    {/* Location */}
                    <div className="space-y-2">
                        <label htmlFor="location" className="text-gray-300 font-semibold flex items-center gap-2">
                            <MapPin size={18} className="text-secondary" /> Location
                        </label>
                        <input
                            type="text"
                            id="location"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            required
                            className="w-full p-3 rounded-lg bg-inputBg border border-white/10 focus:border-primary transition-colors text-white"
                        />
                    </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <label htmlFor="description" className="text-gray-300 font-semibold">Detailed Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        rows="5"
                        className="w-full p-3 rounded-lg bg-inputBg border border-white/10 focus:border-primary transition-colors text-white resize-y"
                    ></textarea>
                </div>
                
                {/* Messages (Error/Success) */}
                {updateError && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="p-3 bg-red-800/30 text-red-300 rounded-lg text-sm border border-red-500/50"
                    >
                        {updateError}
                    </motion.div>
                )}

                {success && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="p-3 bg-green-800/30 text-green-300 rounded-lg text-sm border border-green-500/50 flex items-center gap-2"
                    >
                        <CheckCircle size={20} /> Event updated successfully! Redirecting...
                    </motion.div>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isUpdating || success}
                    className={`w-full py-3 rounded-lg font-bold text-lg transition-colors shadow-lg 
                        ${isUpdating ? 'bg-gray-500 cursor-not-allowed' : 'bg-secondary hover:bg-primary shadow-secondary/30'}
                    `}
                >
                    {isUpdating ? 'Saving Changes...' : 'Update Event'}
                </button>

                <div className="mt-4 text-center">
                    <button type="button" onClick={() => navigate('/admin/dashboard')} className="text-gray-400 hover:text-white transition-colors">
                        Cancel and go back to Dashboard
                    </button>
                </div>
            </form>
        </motion.div>
    );
};

export default Edit