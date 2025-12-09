// File: client/src/pages/Events.jsx (Updated with Fetching and Linking)

import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom'; 
import axios from 'axios';

const API_URL = 'http://localhost:8000/api/events';

const Events = () => {
    const { user, role, logout } = useContext(AuthContext);
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Function to fetch all events (Public Endpoint)
    const fetchEvents = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await axios.get(API_URL);
            setEvents(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching events:", err);
            setError('Failed to load events. Please check server connection.');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    // Helper function for formatting date
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };
    
    // --- Loading and Error States ---
    if (loading) {
        return (
            <div className="events-container" style={{ textAlign: 'center', padding: '50px' }}>
                <p style={{ fontSize: '1.2em', color: '#1890ff' }}>Loading events list...</p>
            </div>
        );
    }
    
    if (error) {
        return (
            <div className="events-container">
                <div className="error-message">
                    Error: {error}
                </div>
            </div>
        );
    }

    // --- Component Render ---
    return (
        <div className="events-container"> 
            <h2>Upcoming Campus Events 🗓️</h2>
            
            {/* User Info and Quick Actions */}
            {user && (
                <div className="user-info-panel">
                    <p>Welcome, **{user.name}**! (Role: <strong style={{ color: role === 'admin' ? '#eb2f96' : '#1890ff' }}>{role}</strong>)</p>
                    
                    {/* Admin ke liye quick link */}
                    {role === 'admin' && (
                        <div style={{ margin: '10px 0' }}>
                            <Link to="/admin/dashboard" className="action-button view-events-button">
                                Go to Admin Panel
                            </Link>
                        </div>
                    )}
                    
                    {/* Logout Button */}
                    <button 
                        onClick={logout} 
                        className="action-button logout-button"
                        style={{ marginTop: '10px' }}
                    >
                        Logout
                    </button>
                </div>
            )}

            {/* Event Listing Section */}
            <div className="events-listing">
                <h3>Total Events Available: {events.length}</h3>
                
                {events.length === 0 ? (
                    <p style={{ padding: '20px', textAlign: 'center', color: '#888' }}>No events have been posted yet!</p>
                ) : (
                    <ul>
                        {events.map(event => (
                            // 🚀 Event Title ko Detail Page se Link kiya gaya
                            <li key={event._id}>
                                <Link 
                                    to={`/event/${event._id}`} 
                                    style={{ color: '#001529', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.15em' }}
                                >
                                    {event.title}
                                </Link>
                                <p style={{ marginTop: '5px', fontSize: '0.9em', color: '#595959' }}>
                                    📅 {formatDate(event.date)} | 📍 {event.location}
                                </p>
                                <p style={{ fontSize: '0.9em', color: '#888' }}>
                                    Organized by: {event.organizer}
                                </p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default Events;