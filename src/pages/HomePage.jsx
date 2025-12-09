// File: client/src/pages/HomePage.jsx (FINAL AND COMPLETE CODE)

import React, { useState, useEffect, useRef } from 'react'; // useRef imported
import axios from 'axios';
import { motion } from 'framer-motion';
import { Zap, ArrowRight, MapPin, Calendar } from 'lucide-react'; 
import { Link, useNavigate } from 'react-router-dom'; 

// Event Card Component 
const EventCard = ({ event }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    // CLASS UPDATED: Ab yeh event-card-base class index.css se aayegi
    className="event-card-base hover:shadow-primary/30 transform hover:-translate-y-1" 
  >
    {console.log("HOMEPAGE ID for Linking:", event._id)} 
    {console.log(`Event Card: ${event.title} is linking to ID: ${event._id}`)}


    <div className="flex items-center justify-between mb-3">
        <h3 className="text-xl font-bold text-white line-clamp-1">{event.title}</h3>
        <span className="text-sm bg-primary/20 text-primary px-3 py-1 rounded-full font-medium">{event.organizer}</span>
    </div>
    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{event.description}</p>
    
    <div className="space-y-2 text-gray-300 text-sm">
        <div className="flex items-center gap-2">
            <Calendar size={16} className="text-secondary" />
            <p>{new Date(event.date).toLocaleDateString()} at {new Date(event.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
        </div>
        <div className="flex items-center gap-2">
            <MapPin size={16} className="text-secondary" />
            <p className="line-clamp-1">{event.location}</p>
        </div>
    </div>

    <Link 
        to={`/event/${event._id}`} 
        // CLASS UPDATED: btn-base class index.css se aayegi
        className="mt-4 w-full btn-base bg-primary hover:bg-secondary text-white" 
    >
        View Details
    </Link>
  </motion.div>
);


const HomePage = () => {
    const navigate = useNavigate(); 
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const eventsSectionRef = useRef(null); // Ref initialized for scrolling

    // Function to handle scroll on Explore click
    const handleExploreClick = () => {
        eventsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await axios.get('/events'); 
                setEvents(response.data.data);
                setLoading(false); 
            } catch (err) {
                console.error("❌ API Call Failed/Timed Out:", err.message);
                setError('Failed to load events from the server.');
                setLoading(false); 
            }
        };
        fetchEvents();
    }, []); 

  return (
    <div className="relative overflow-hidden pt-10 pb-20 px-4 max-w-7xl mx-auto min-h-[calc(100vh-80px)] text-white"> 
      
      <div className="flex flex-col md:flex-row items-center gap-12 relative z-10 mb-20">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="md:w-1/2 text-center md:text-left pt-10">
          <span className="px-4 py-2 rounded-full bg-white/10 text-primary text-sm font-semibold border border-white/10 inline-block mb-4">
            🚀 The Future of Campus Life
          </span>
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight">
            Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Amazing</span> Campus Events
          </h1>
          <p className="mt-6 text-gray-400 text-lg">
            Join the most vibrant student community. Participate in hackathons, fests, and workshops. All in one place.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button 
                onClick={handleExploreClick} // <--- SCROLL FUNCTION ADDED HERE
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-secondary px-8 py-4 rounded-xl font-bold text-lg hover:scale-[1.03] transition-transform shadow-lg shadow-primary/30 text-white"
            >
              Explore Events <ArrowRight size={20}/>
            </button>
            <button 
                onClick={() => navigate('/create-event')}
                className="px-8 py-4 rounded-xl font-bold text-lg border border-white/20 hover:bg-white/5 transition-colors"
            >
              Create Event
            </button>
          </div>

          <div className="mt-12 flex gap-10 justify-center md:justify-start">
            <div>
              <h3 className="text-4xl font-bold text-primary">{events.length}+</h3> 
              <p className="text-gray-500 text-sm">Active Events</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-primary">200+</h3>
              <p className="text-gray-500 text-sm">Events Hosted</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="md:w-1/2 mt-16 md:mt-0 flex justify-center md:justify-end">
          {/* Preview Card: Real Event data dikhaao agar available hai */}
          {events.length > 0 ? (
            <div className="max-w-sm w-full">
              <EventCard event={events[0]} />
            </div>
          ) : (
            <div className="text-center text-gray-500 border border-white/10 p-10 rounded-xl bg-cardBg w-full max-w-sm">
              Event Card Preview
            </div>
          )}
        </motion.div>
      </div>

      
      <section ref={eventsSectionRef} className="mt-16 pt-10 border-t border-white/10"> {/* <--- REF ADDED HERE */}
        <h2 className="text-4xl font-bold mb-8 text-center">Upcoming Events ({events.length})</h2>

        {loading && <p className="text-center text-primary">Loading events...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}
        
        {!loading && events.length > 0 && (
          <div className="p-4"> 
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"> 
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          </div>
        )}

        {!loading && events.length === 0 && !error && (
          <div className="text-center p-10 bg-cardBg rounded-xl border border-white/10 max-w-lg mx-auto">
            <Zap size={30} className="text-primary mx-auto mb-4" />
            <p className="text-lg">No upcoming events found. Be the first to create one!</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;