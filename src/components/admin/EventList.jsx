// File: client/src/components/admin/EventList.jsx (Updated to show Attendee Count)

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; 

const API_URL = 'http://localhost:8000/api/events';

// Custom Date Formatter
const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

const EventList = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const token = localStorage.getItem('token'); 

    // ... (fetchEvents, handleDelete functions remain the same) ...
    const fetchEvents = async () => {
        setLoading(true);
        setError(null);
        try {
            // Server se event list fetch karein (jismein ab attendees data bhi hoga)
            const res = await axios.get(API_URL);
            setEvents(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching events:", err);
            setError('Failed to load events. Please check server.');
            setLoading(false);
        }
    };
    
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this event?')) {
            return;
        }

        try {
            const config = {
                headers: { Authorization: `Bearer ${token}` },
            };
            
            await axios.delete(`${API_URL}/${id}`, config);
            
            setEvents(events.filter(event => event._id !== id));
            alert(`Event deleted successfully.`);

        } catch (err) {
            console.error("Error deleting event:", err);
            setError('Failed to delete event. Check if token is valid.');
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);
    
    // ... (Loading, Error, Empty States) ...
    if (loading) { /* ... */ }
    if (error) { /* ... */ }
    if (events.length === 0) { /* ... */ }


    // --- Component Render (Table) ---
    return (
        <div style={{ marginTop: '30px', border: '1px solid #e8e8e8', borderRadius: '8px', overflow: 'hidden' }}>
            <h3 style={{ padding: '15px 20px', backgroundColor: '#f0f2f5', borderBottom: '1px solid #e8e8e8' }}>
                Event Management ({events.length} current events)
            </h3>
            
            <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
                <thead>
                    <tr style={{ backgroundColor: '#fafafa', borderBottom: '1px solid #e8e8e8' }}>
                        <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.9em', color: '#595959' }}>Title</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.9em', color: '#595959' }}>Date</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.9em', color: '#595959' }}>Location</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.9em', color: '#595959' }}>Organizer</th>
                        {/* 🚀 NEW COLUMN: Attendee Count */}
                        <th style={{ padding: '12px', textAlign: 'center', fontSize: '0.9em', color: '#595959' }}>Attendees</th> 
                        <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.9em', color: '#595959' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {events.map((event, index) => (
                        <tr 
                            key={event._id} 
                            style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fcfcfc' }}
                        >
                            <td style={{ padding: '12px', fontSize: '0.95em', color: '#333' }}>{event.title}</td>
                            <td style={{ padding: '12px', fontSize: '0.95em', color: '#666' }}>{formatDate(event.date)}</td>
                            <td style={{ padding: '12px', fontSize: '0.95em', color: '#666' }}>{event.location}</td>
                            <td style={{ padding: '12px', fontSize: '0.95em', color: '#666' }}>{event.organizer}</td>
                            
                            {/* 🚀 NEW CELL: Displaying attendee count */}
                            <td style={{ padding: '12px', fontSize: '0.95em', color: '#1890ff', textAlign: 'center', fontWeight: 'bold' }}>
                                {/* Check karte hain ki attendees array maujood hai aur uski length kitni hai */}
                                {event.attendees ? event.attendees.length : 0} 
                            </td>
                            
                            <td style={{ padding: '12px' }}>
                                <div className="admin-event-actions" style={{ display: 'flex', gap: '10px' }}>
                                    {/* Edit Link */}
                                    <Link 
                                        to={`/admin/edit-event/${event._id}`} 
                                        style={{ color: '#1890ff', textDecoration: 'none', fontWeight: 'bold' }}
                                    >
                                        Edit
                                    </Link>
                                    
                                    {/* Delete Button */}
                                    <button 
                                        onClick={() => handleDelete(event._id)}
                                        style={{ background: 'none', border: 'none', color: '#ff4d4f', cursor: 'pointer', fontWeight: 'bold' }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default EventList;