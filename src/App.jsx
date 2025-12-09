// File: client/src/App.jsx (Final Admin Routes - Create & Edit)

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login'; 
import AdminDashboard from './pages/AdminDashboard'; 
import ProtectedRoute from './components/ProtectedRoute'; 
import Home from './pages/Home'; 
import Events from './pages/Events';
import Signup from './pages/Signup'; 
// 🚀 Existing Import: Event Creation Form
import CreateEvent from './pages/admin/CreateEvent'; 
// ✅ NEW IMPORT: Event Edit Page
import EditEventPage from './pages/EditEventPage'; 
import EventDetailPage from './pages/EventDetailPage';

function App() {
    return (
        <Router>
            <div className="App">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/event/:id" element={<EventDetailPage />} />
                    
                    {/* User/Student Protected Route */}
                    <Route 
                        path="/events" 
                        element={
                            <ProtectedRoute>
                                <Events /> 
                            </ProtectedRoute>
                        } 
                    />

                    {/* --- Admin Protected Routes --- */}
                    <Route 
                        path="/admin/dashboard" 
                        element={
                            <ProtectedRoute allowedRole="admin">
                                <AdminDashboard />
                            </ProtectedRoute>
                        } 
                    />
                    
                    {/* Route 1: Create Event */}
                    <Route 
                        path="/admin/create-event" 
                        element={
                            <ProtectedRoute allowedRole="admin">
                                <CreateEvent />
                            </ProtectedRoute>
                        } 
                    />

                    {/* 🚀 Route 2: Edit Event (Dynamic ID ke saath) */}
                    <Route 
                        path="/admin/edit-event/:id" // Path must match the <Link to="..."> in EventList.jsx
                        element={
                            <ProtectedRoute allowedRole="admin">
                                <EditEventPage /> 
                            </ProtectedRoute>
                        } 
                    />

                    {/* Fallback Route */}
                    <Route path="*" element={<div>404 Page Not Found</div>} />

                </Routes>
            </div>

        </Router>
    );
}

export default App;