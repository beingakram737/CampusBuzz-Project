// File: client/src/pages/AdminDashboard.jsx (Vanilla CSS Update)

import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import EventList from '../components/admin/EventList';

const AdminDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="admin-container"> {/* CSS Class use kiya */}
            <h2>Admin Dashboard</h2>

            <div className="admin-info"> {/* CSS Class use kiya */}
                <p>Welcome, <strong>{user?.name}</strong>!</p>
                <p>Role: <strong>{user?.role}</strong></p>
            </div>

            <div className="admin-actions"> {/* CSS Class use kiya */}
                {/* Link for Creating New Event */}
                <Link to="/admin/create-event" className="action-button view-events-button">
                    + Naya Event Banayein
                </Link>

                {/* Logout Button */}
                <button 
                    onClick={handleLogout} 
                    className="action-button logout-button"
                >
                    Logout
                </button>
            </div>

            <div className="admin-features"> {/* CSS Class use kiya */}
                <h3>Admin Features</h3>
                <ul>
                    <li>Manage User Accounts (Future Feature)</li>
                    <li>View Analytics & Reports (Future Feature)</li>
                    <li>Configure Settings (Future Feature)</li>
                </ul>
            </div>

            {/* Event List Component jo Admin CRUD operations dikhayega */}
            <h3 style={{ marginTop: '40px', color: '#001529' }}>Event Management</h3>
            <EventList isAdmin={true} />
            
        </div>
    );
};

export default AdminDashboard;