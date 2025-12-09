// File: client/src/components/Navbar.jsx (Final Pure CSS version)

import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
// Note: Lucide icons yahan se hata diye kyonki TailWind nahi hai
// Lekin aap chahein toh unhe rakh sakte hain, woh CSS ko affect nahi karenge.

const Navbar = () => {
    const { user, role, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const userName = user ? user.name.split(' ')[0] : 'User';

    return (
        <nav className="navbar"> 
            <div className="navbar-brand">
                <Link to="/" className="nav-link home-link">
                    CampusBuzz
                </Link>
            </div>

            <div className="navbar-links">
                
                {/* Logged OUT Links */}
                {!user && (
                    <>
                        {/* Dummy links, jinko aap aage bana sakte hain */}
                        <Link to="/events" className="nav-link">Events</Link>
                        <Link to="/community" className="nav-link">Community</Link>
                        
                        <Link to="/login" className="nav-link login-link">Login</Link>
                        <Link to="/signup" className="nav-link register-link">Register</Link>
                    </>
                )}

                {/* Logged IN Links */}
                {user && (
                    <>
                        <Link to="/events" className="nav-link">Events</Link>
                        
                        {/* Admin Link */}
                        {role === 'admin' && (
                            <Link to="/admin/dashboard" className="nav-link admin-link">Admin Panel</Link>
                        )}
                        
                        {/* Logout Button */}
                        <button onClick={handleLogout} className="nav-link logout-button">
                            Logout ({userName})
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;