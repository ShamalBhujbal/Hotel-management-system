import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/bookings`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      setError('Failed to load bookings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await axios.delete(`${API_URL}/bookings/${bookingId}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        setSuccess('Booking cancelled successfully!');
        fetchBookings();
      } catch (error) {
        setError('Failed to cancel booking. Please try again.');
      }
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      PENDING: { bg: 'rgba(255, 193, 7, 0.2)', color: '#ffc107', border: '1px solid rgba(255, 193, 7, 0.3)' },
      CONFIRMED: { bg: 'rgba(25, 135, 84, 0.2)', color: '#198754', border: '1px solid rgba(25, 135, 84, 0.3)' },
      CANCELLED: { bg: 'rgba(220, 53, 69, 0.2)', color: '#dc3545', border: '1px solid rgba(220, 53, 69, 0.3)' },
      PAID: { bg: 'rgba(13, 202, 240, 0.2)', color: '#0dcaf0', border: '1px solid rgba(13, 202, 240, 0.3)' }
    };
    const style = styles[status] || { bg: 'rgba(108, 117, 125, 0.2)', color: '#6c757d', border: '1px solid rgba(108, 117, 125, 0.3)' };
    return (
      <span className="badge" style={{
        ...style,
        padding: '0.5rem 0.75rem',
        borderRadius: '6px',
        fontSize: '0.75rem',
        fontWeight: '500'
      }}>
        {status}
      </span>
    );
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
    <div className="min-vh-100 py-5 animated-bg hotel-pattern">
      <div className="particles">
        {[...Array(12)].map((_, i) => (
          <div 
            key={i} 
            className="particle" 
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`
            }}
          />
        ))}
      </div>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div>
            <h1 className="hero-text mb-3" style={{ fontSize: '3rem' }}>MY BOOKINGS</h1>
            <p className="hero-subtitle">Manage your hotel reservations</p>
          </div>
          <button className="btn btn-primary neon-glow floating" onClick={() => navigate('/book')} style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            ➕ New Booking
          </button>
        </div>

        {error && (
          <div className="alert alert-danger border-0 mb-4" style={{
            background: 'rgba(220, 53, 69, 0.1)',
            color: '#ff6b6b',
            borderRadius: '12px'
          }}>
            {error}
          </div>
        )}

        {success && (
          <div className="alert alert-success border-0 mb-4" style={{
            background: 'rgba(25, 135, 84, 0.1)',
            color: '#20c997',
            borderRadius: '12px'
          }}>
            {success}
          </div>
        )}

        {bookings.length === 0 ? (
          <div className="card border-0 morphism neon-glow" style={{
            borderRadius: '20px',
            background: 
              'linear-gradient(145deg, #1e1e1e, #0a0a0a), ' +
              'url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 50 50\'><rect width=\'50\' height=\'50\' fill=\'none\'/><g fill=\'%23667eea\' opacity=\'0.03\'><rect x=\'10\' y=\'10\' width=\'8\' height=\'15\'/><rect x=\'25\' y=\'12\' width=\'8\' height=\'15\'/><circle cx=\'20\' cy=\'35\' r=\'2\'/></g></svg>")'
          }}>
            <div className="card-body text-center py-5">
              <div className="mb-4" style={{ fontSize: '4rem', opacity: 0.3 }}>🏨</div>
              <h4 className="fw-bold mb-3 text-shimmer" style={{ fontSize: '2rem' }}>No Bookings Yet</h4>
              <p className="mb-4" style={{ color: '#c0c0c0' }}>Start your journey by booking your first hotel</p>
              <button className="btn btn-primary neon-glow" onClick={() => navigate('/book')} style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Book Your First Hotel
              </button>
            </div>
          </div>
        ) : (
          <div className="row g-4">
            {bookings.map((booking, index) => (
              <div key={booking.id} className="col-lg-6 slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="card border-0 h-100 morphism hover-lift" style={{
                  borderRadius: '20px',
                  border: '1px solid rgba(102, 126, 234, 0.1)'
                }}>
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h5 className="fw-bold mb-1">{booking.room?.hotel?.name || 'N/A'}</h5>
                        <p className="text-muted small mb-0">
                          📍 {booking.room?.hotel?.city?.name || 'Unknown City'}
                        </p>
                      </div>
                      <span className="badge bg-secondary"># {booking.id}</span>
                    </div>
                    
                    <div className="row g-3 mb-4">
                      <div className="col-6">
                        <div className="small" style={{ color: '#ffffff' }}>Room</div>
                        <div className="fw-500" style={{ color: '#ffffff' }}>Room {booking.room?.roomNumber}</div>
                        <div className="small" style={{ color: '#e0e0e0' }}>{booking.room?.roomType} • {booking.room?.acType}</div>
                      </div>
                      <div className="col-6">
                        <div className="small" style={{ color: '#ffffff' }}>Guests</div>
                        <div className="fw-500" style={{ color: '#ffffff' }}>{booking.numberOfGuests} Guest{booking.numberOfGuests > 1 ? 's' : ''}</div>
                      </div>
                      <div className="col-6">
                        <div className="small" style={{ color: '#ffffff' }}>Check-in</div>
                        <div className="fw-500" style={{ color: '#ffffff' }}>{booking.checkInDate}</div>
                      </div>
                      <div className="col-6">
                        <div className="small" style={{ color: '#ffffff' }}>Check-out</div>
                        <div className="fw-500" style={{ color: '#ffffff' }}>{booking.checkOutDate}</div>
                      </div>
                    </div>
                    
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div>
                        <div className="small" style={{ color: '#ffffff' }}>Total Amount</div>
                        <div className="h5 fw-bold mb-0">₹{booking.totalPrice?.toFixed(2) || '0.00'}</div>
                      </div>
                      <div className="text-end">
                        <div className="mb-1">{getStatusBadge(booking.bookingStatus)}</div>
                        <div>{getStatusBadge(booking.paymentStatus)}</div>
                      </div>
                    </div>
                    
                    <div className="d-flex gap-2">
                      {booking.bookingStatus !== 'CANCELLED' && booking.paymentStatus !== 'PAID' && (
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleCancelBooking(booking.id)}
                        >
                          Cancel
                        </button>
                      )}
                      {booking.paymentStatus === 'PENDING' && booking.bookingStatus === 'PENDING' && (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => navigate(`/booking/${booking.room?.id}`)}
                        >
                          Pay Now
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
