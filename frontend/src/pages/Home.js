import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const Home = () => {
  const [hotels, setHotels] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCities();
    fetchHotels();
  }, []);

  useEffect(() => {
    if (selectedCity) {
      fetchHotelsByCity(selectedCity);
    } else {
      fetchHotels();
    }
  }, [selectedCity]);

  const fetchCities = async () => {
    try {
      const response = await axios.get(`${API_URL}/cities`);
      setCities(response.data);
    } catch (error) {
      console.error('Error fetching cities:', error);
    }
  };

  const fetchHotels = async () => {
    try {
      const response = await axios.get(`${API_URL}/hotels`);
      setHotels(response.data);
    } catch (error) {
      console.error('Error fetching hotels:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchHotelsByCity = async (cityId) => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/hotels/city/${cityId}`);
      setHotels(response.data);
    } catch (error) {
      console.error('Error fetching hotels by city:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchLocation.trim()) {
      if (selectedCity) {
        fetchHotelsByCity(selectedCity);
      } else {
        fetchHotels();
      }
      return;
    }
    
    try {
      const response = await axios.get(`${API_URL}/hotels/search?location=${searchLocation}`);
      setHotels(response.data);
    } catch (error) {
      console.error('Error searching hotels:', error);
    }
  };

  const handleViewRooms = (hotelId) => {
    navigate(`/dashboard?hotelId=${hotelId}`);
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100">
      {/* Hero Section */}
      <section className="position-relative animated-bg luxury-bg" style={{
        background: 
          'linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(10, 10, 10, 0.8) 100%), ' +
          'url("https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        padding: '8rem 0 6rem',
        overflow: 'hidden'
      }}>
        <div className="particles">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i} 
              className="particle" 
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 15}s`,
                animationDuration: `${15 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{
          background: 'radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(118, 75, 162, 0.1) 0%, transparent 50%)'
        }}></div>
        
        <div className="container position-relative">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8 fade-in-up">
              <h1 className="hero-text mb-4 floating">
                LUXURY REDEFINED
              </h1>
              <p className="hero-subtitle mb-5">
                Discover exceptional hotels and create unforgettable experiences
              </p>
              
              {/* Search Form */}
              <form onSubmit={handleSearch} className="glass-effect morphism p-4 rounded-4 mx-auto neon-glow" style={{ maxWidth: '600px' }}>
                <div className="row g-3">
                  <div className="col-md-5">
                    <select
                      className="form-control"
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      style={{ color: '#ffffff', background: '#1a1a1a' }}
                    >
                      <option value="" style={{ color: '#ffffff', background: '#1a1a1a' }}>All Cities</option>
                      {cities.map((city) => (
                        <option key={city.id} value={city.id} style={{ color: '#ffffff', background: '#1a1a1a' }}>
                          {city.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-5">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search location..."
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      style={{ color: '#ffffff', background: '#1a1a1a' }}
                    />
                  </div>
                  <div className="col-md-2">
                    <button type="submit" className="btn btn-primary w-100">
                      🔍
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Hotels Section */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3 text-shimmer" style={{ fontSize: '2.5rem' }}>Featured Hotels</h2>
            <div className="mx-auto glow-effect floating" style={{ width: '100px', height: '4px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '2px' }}></div>
          </div>
          
          {hotels.length === 0 ? (
            <div className="text-center py-5">
              <div className="fs-5" style={{ color: '#d0d0d0' }}>No hotels found</div>
              <p style={{ color: '#b0b0b0' }}>Try adjusting your search criteria</p>
            </div>
          ) : (
            <div className="row g-4">
              {hotels.map((hotel, index) => (
                <div key={hotel.id} className="col-lg-4 col-md-6 fade-in-up bounce-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="card h-100 border-0 morphism hover-lift pulse-glow" style={{
                    borderRadius: '20px',
                    overflow: 'hidden'
                  }}>
                    {hotel.imageUrl ? (
                      <img 
                        src={hotel.imageUrl} 
                        className="card-img-top"
                        style={{ height: '220px', objectFit: 'cover' }}
                        alt={hotel.name}
                      />
                    ) : (
                      <div className="d-flex align-items-center justify-content-center" style={{
                        height: '220px',
                        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                        fontSize: '3rem'
                      }}>
                        🏨
                      </div>
                    )}
                    
                    <div className="card-body p-4">
                      <h5 className="card-title fw-bold mb-3">{hotel.name}</h5>
                      
                      <div className="d-flex align-items-center mb-2" style={{ color: '#ffffff' }}>
                        <span className="me-2">📍</span>
                        <span>{hotel.location}</span>
                        {hotel.city && <span className="ms-2">• {hotel.city.name}</span>}
                      </div>
                      
                      <div className="d-flex align-items-center mb-3" style={{ color: '#ffffff' }}>
                        <span className="me-2">⭐</span>
                        <span className="fw-500">{hotel.rating}</span>
                      </div>
                      
                      {hotel.description && (
                        <p className="card-text small mb-4" style={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          color: '#e0e0e0'
                        }}>
                          {hotel.description}
                        </p>
                      )}
                      
                      <button 
                        className="btn btn-primary w-100"
                        onClick={() => handleViewRooms(hotel.id)}
                      >
                        View Rooms
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
