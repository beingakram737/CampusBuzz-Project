import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage'; 
import LoginPage from '../pages/LoginPage'; 
import Layout from '../components/Layout'; 

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout mein Navbar/Footer rahega */}
        <Route path="/" element={<Layout />}> 
          <Route index element={<HomePage />} />
          {/* Baaki routes yahan aayenge */}
        </Route>
        
        {/* Login/Signup ka alag page hoga jismein Navbar nahi hoga */}
        <Route path="/login" element={<LoginPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;