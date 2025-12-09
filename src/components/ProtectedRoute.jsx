// File: client/src/components/ProtectedRoute.jsx

import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// 'allowedRole' optional hai. Agar specify nahi kiya, toh bas login check hoga.
const ProtectedRoute = ({ children, allowedRole = null }) => {
    
    const { user, loading, role } = useContext(AuthContext);

    // 1. Loading State
    if (loading) {
        return <div>Loading user authentication...</div>; 
    }

    // 2. Login Check: Agar user login nahi hai, toh unhe login page par bhej do
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // 3. Role Check (Agar allowedRole specify kiya gaya hai)
    if (allowedRole && role !== allowedRole) {
        // Agar user login hai, lekin role match nahi karta (e.g., Student trying to access Admin)
        // Toh unhe Home page ya kisi unauthorized page par bhej do
        return <Navigate to="/" replace />; 
    }

    // 4. Sab theek hai: Component ko render kar do
    return children;
};

export default ProtectedRoute;