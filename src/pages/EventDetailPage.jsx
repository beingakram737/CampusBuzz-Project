// File: client/src/pages/EventDetailPage.jsx (FINAL - REGISTRATION REMOVED)

import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext'; 

const API_URL = 'http://localhost:8000/api/events';

const EventDetailPage = () => {
    const { id } = useParams(); 
    const navigate = useNavigate();
    // AuthContext ab sirf login status ke liye use ho raha hai, registration ke liye nahi
    const { user } = useContext(AuthContext); 
    // token ki ab zaroorat nahi hai agar koi protected action nahi ho raha ho
    // const token = localStorage.getItem('token'); 

    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // Registration State hata diye gaye hain ❌
    // const [isRegistered, setIsRegistered] = useState(false); 
    // const [regMessage, setRegMessage] = useState(''); 
    // const [isRegistering, setIsRegistering] = useState(false); 

    // --- Data Fetching ---
    useEffect(() => {
        let isMounted = true; 

        const fetchEvent = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await axios.get(`${API_URL}/${id}`);
                
                if (!isMounted) return; 

                const fetchedEvent = response.data.data;
                setEvent(fetchedEvent); 

                // Registration Status Check logic hata diya gaya hai ❌
                
                setLoading(false);

            } catch (err) {
                if (!isMounted) return;

                console.error("Error fetching event details:", err);
                const errMsg = err.response?.data?.message || 'Could not load event details. Please check server status.';
                
                setError(errMsg);
                setLoading(false);
                setEvent(null); 
            }
        };

        fetchEvent();

        // Cleanup function
        return () => {
            isMounted = false;
        };
    }, [id, user]); 

    // handleRegistration function hata diya gaya hai ❌
    
    // --- Loading, Error States (RENDER BLOCK) ---
    if (loading) {
        return (
            <div className="login-container">
                <div className="login-form" style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '1.2em', color: '#1890ff' }}>Loading event details...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="login-container">
                <div className="login-form">
                    <div className="error-message">Error: {error}</div>
                    <button onClick={() => navigate('/events')} className="login-form button" style={{ backgroundColor: '#faad14' }}>Go back to Event List</button>
                </div>
            </div>
        );
    }

    // Final check for event data
    if (!event) {
        return (
             <div className="login-container">
                <div className="login-form">
                    <div className="error-message">Error: Event data is unavailable after loading attempt.</div>
                    <button onClick={() => navigate('/events')} className="login-form button" style={{ backgroundColor: '#faad14' }}>Go back to Event List</button>
                </div>
            </div>
        );
    }

    // --- Component Render ---
    return (
        <div className="events-container"> 
            <h2 style={{ fontSize: '2em', textAlign: 'center' }}>{event.title}</h2>
            <div style={{ marginTop: '30px', padding: '20px', border: '1px solid #e8e8e8', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
                
                {/* Event Metadata */}
                <p style={{ marginBottom: '10px', fontSize: '1.1em' }}><strong>📅 Date & Time:</strong> {new Date(event.date).toLocaleString()}</p>
                <p style={{ marginBottom: '10px', fontSize: '1.1em' }}><strong>📍 Location:</strong> {event.location}</p>
                <p style={{ marginBottom: '20px', fontSize: '1.1em' }}><strong>🧑‍💼 Organizer:</strong> {event.organizer}</p>
                
                <hr style={{ borderTop: '1px solid #eee', marginBottom: '20px' }} />

                {/* Description */}
                <h3>Event Description</h3>
                <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6', color: '#595959' }}>{event.description}</p>

                <hr style={{ borderTop: '1px solid #eee', margin: '30px 0' }} />

                {/* Registration Section hata diya gaya hai ❌ */}
                
            </div>

            <div style={{ textAlign: 'center', marginTop: '30px' }}>
                <button 
                    onClick={() => navigate('/events')} 
                    style={{ background: 'none', border: 'none', color: '#1890ff', cursor: 'pointer', fontSize: '1em' }}
                >
                    ← Back to All Events
                </button>
            </div>
        </div>
    );
};

export default EventDetailPage;