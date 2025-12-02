import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg glass-effect sticky-top" style={{
      background: 'rgba(10, 10, 10, 0.95)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      padding: '1rem 0'
    }}>
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3" to="/" style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          HotelMS
        </Link>
        
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span style={{ color: '#e5e5e5' }}>☰</span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link fw-500 px-3" to="/" style={{ color: '#ffffff' }}>Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-500 px-3" to="/about" style={{ color: '#ffffff' }}>About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-500 px-3" to="/contact" style={{ color: '#ffffff' }}>Contact</Link>
            </li>
            {user && (
              <>
                {user.role === 'ADMIN' ? (
                  <li className="nav-item">
                    <Link className="nav-link fw-500 px-3" to="/admin" style={{ color: '#ffffff' }}>Dashboard</Link>
                  </li>
                ) : (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link fw-500 px-3" to="/book" style={{ color: '#ffffff' }}>Book</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link fw-500 px-3" to="/dashboard" style={{ color: '#ffffff' }}>Bookings</Link>
                    </li>
                  </>
                )}
              </>
            )}
          </ul>
          
          <div className="d-flex align-items-center gap-3">
            {user ? (
              <>
                <span className="small" style={{ color: '#d0d0d0' }}>
                  {user.name} • {user.role}
                </span>
                <button className="btn btn-outline-primary btn-sm" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-primary btn-sm" to="/login">
                  Login
                </Link>
                <Link className="btn btn-primary btn-sm" to="/register">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

