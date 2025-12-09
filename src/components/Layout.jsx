import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar'; 

function Layout() {
  return (
    <div className="min-h-screen bg-darkBg text-gray-100">
      <Navbar />
      <main className="pt-20"> {/* pt-20 navbar ke neeche space dega */}
        <Outlet /> 
      </main>
      {/* Footer yahan aayega */}
    </div>
  );
}

export default Layout;