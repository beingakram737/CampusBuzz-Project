// File: client/src/pages/Home.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        // ✅ home-container class use kiya
        <div className="home-container"> 
            <header className="home-header" style={{ marginBottom: '30px' }}>
                <h2>Welcome to CampusBuzz! 📢</h2>
                <p style={{ color: '#595959', fontSize: '1.1em' }}>Your centralized hub for college events.</p>
            </header>
            
            <section className="home-action-section" style={{ padding: '20px', borderTop: '1px solid #f0f0f0' }}>
                <p style={{ fontSize: '1.2em', marginBottom: '15px' }}>
                    Access all events and features by logging in:
                </p>
                
                <Link 
                    to="/login" 
                    className="action-button view-events-button" // Styling ke liye same classes use kiye
                    style={{ margin: '10px', display: 'inline-block' }} 
                >
                    Login / Register
                </Link> 

                <p style={{ marginTop: '25px', color: '#8c8c8c', fontSize: '0.9em' }}>
                    (Note: Events page aur Admin Panel sirf login karne ke baad available honge)
                </p>
            </section>
        </div>
    );
};

export default Home;