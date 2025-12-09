// File: client/src/pages/CreateEventPage.jsx

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Zap, CheckCircle } from 'lucide-react';

const CreateEventPage = () => {
    const navigate = useNavigate();

    // State to store form data
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        organizer: ''
    });

    // State for loading, error, and success messages
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    // Handle input changes (title, date, etc.)
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            // Check if date is in the future
            const eventDate = new Date(formData.date);
            if (eventDate < new Date()) {
                setError("Event date must be in the future.");
                setLoading(false);
                return;
            }

            // API Call: POST request to create the event
            const response = await axios.post('/events', formData);
            
            console.log("✅ Event Creation Success:", response.data.data);
            setSuccess(true);
            
            // Success hone par 2 second baad Home Page par redirect karna
            setTimeout(() => {
                navigate('/');
            }, 2000);

        } catch (err) {
            console.error("❌ Event Creation Failed:", err);
            // Validation errors (400) ko server se lekar display karna
            const errorMessage = err.response && err.response.data && err.response.data.message 
                                ? err.response.data.message 
                                : 'Failed to create event. Please check your inputs.';
            setError(errorMessage);
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="pt-10 pb-20 px-4 max-w-3xl mx-auto min-h-[calc(100vh-80px)]"
        >
            <header className="text-center mb-10">
                <Zap size={36} className="text-primary mx-auto mb-3" />
                <h1 className="text-4xl font-extrabold text-white">Organize a New Event</h1>
                <p className="mt-2 text-gray-400">Fill out the details below to create an official campus event.</p>
            </header>

            <form onSubmit={handleSubmit} className="p-8 bg-cardBg rounded-xl shadow-2xl border border-white/10 space-y-6">
                
                {/* Title */}
                <div className="space-y-2">
                    <label htmlFor="title" className="text-gray-300 font-semibold flex items-center gap-2">
                        Event Title
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        placeholder="e.g., Annual Hackathon 2025"
                        className="w-full p-3 rounded-lg bg-inputBg border border-white/10 focus:border-primary transition-colors text-white"
                    />
                </div>

                {/* Organizer */}
                <div className="space-y-2">
                    <label htmlFor="organizer" className="text-gray-300 font-semibold flex items-center gap-2">
                        Organizer Name
                    </label>
                    <input
                        type="text"
                        id="organizer"
                        name="organizer"
                        value={formData.organizer}
                        onChange={handleChange}
                        required
                        placeholder="e.g., IEEE Student Chapter"
                        className="w-full p-3 rounded-lg bg-inputBg border border-white/10 focus:border-primary transition-colors text-white"
                    />
                </div>

                {/* Date & Location (In one row) */}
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
                            className="w-full p-3 rounded-lg bg-inputBg border border-white/10 focus:border-primary transition-colors text-white"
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
                            placeholder="e.g., Auditorium Hall B"
                            className="w-full p-3 rounded-lg bg-inputBg border border-white/10 focus:border-primary transition-colors text-white"
                        />
                    </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <label htmlFor="description" className="text-gray-300 font-semibold flex items-center gap-2">
                        Detailed Description
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        rows="5"
                        placeholder="Describe the event, agenda, and target audience."
                        className="w-full p-3 rounded-lg bg-inputBg border border-white/10 focus:border-primary transition-colors text-white resize-y"
                    ></textarea>
                </div>
                
                {/* Messages (Error/Success) */}
                {error && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="p-3 bg-red-800/30 text-red-300 rounded-lg text-sm border border-red-500/50"
                    >
                        {error}
                    </motion.div>
                )}

                {success && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="p-3 bg-green-800/30 text-green-300 rounded-lg text-sm border border-green-500/50 flex items-center gap-2"
                    >
                        <CheckCircle size={20} /> Event created successfully! Redirecting...
                    </motion.div>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading || success}
                    className={`w-full py-3 rounded-lg font-bold text-lg transition-colors shadow-lg 
                        ${loading ? 'bg-gray-500 cursor-not-allowed' : 'bg-primary hover:bg-secondary shadow-primary/30'}
                    `}
                >
                    {loading ? 'Publishing Event...' : 'Publish Event'}
                </button>
            </form>
        </motion.div>
    );
};

export default CreateEventPage;