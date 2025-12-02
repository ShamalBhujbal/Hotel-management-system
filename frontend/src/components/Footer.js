import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="mt-auto" style={{
      background: 'rgba(10, 10, 10, 0.8)',
      backdropFilter: 'blur(20px)',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      padding: '3rem 0 2rem'
    }}>
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3">
            <h5 className="gradient-text mb-3">HotelMS</h5>
            <p style={{ color: '#b0b0b0', fontSize: '0.9rem' }}>
              Luxury redefined through exceptional hospitality experiences.
            </p>
          </div>
          <div className="col-md-4 mb-3">
            <h6 className="fw-bold mb-3" style={{ color: '#ffffff' }}>Quick Links</h6>
            <div className="d-flex flex-wrap gap-3">
              <Link to="/" className="text-decoration-none" style={{ color: '#d0d0d0', fontSize: '0.9rem' }}>Home</Link>
              <Link to="/about" className="text-decoration-none" style={{ color: '#d0d0d0', fontSize: '0.9rem' }}>About</Link>
              <Link to="/contact" className="text-decoration-none" style={{ color: '#d0d0d0', fontSize: '0.9rem' }}>Contact</Link>
              <Link to="/login" className="text-decoration-none" style={{ color: '#d0d0d0', fontSize: '0.9rem' }}>Login</Link>
              <Link to="/register" className="text-decoration-none" style={{ color: '#d0d0d0', fontSize: '0.9rem' }}>Register</Link>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <h6 className="fw-bold mb-3" style={{ color: '#ffffff' }}>Developers</h6>
            <div className="d-flex flex-column gap-2">
              <a href="mailto:shamalbhujbal.cmaug25@gmail.com" className="text-decoration-none" style={{ color: '#d0d0d0', fontSize: '0.85rem' }}>✉️ Shamal Bhujbal</a>
              <a href="mailto:ishan.raizada.cmaug25@gmail.com" className="text-decoration-none" style={{ color: '#d0d0d0', fontSize: '0.85rem' }}>✉️ Ishan Raizada</a>
              <a href="mailto:Manish.Chaudhari.cmaug25@gmail.com" className="text-decoration-none" style={{ color: '#d0d0d0', fontSize: '0.85rem' }}>✉️ Manish Chaudhari</a>
            </div>
          </div>
        </div>
        <hr style={{ borderColor: 'rgba(255, 255, 255, 0.1)', margin: '2rem 0 1rem' }} />
        <div className="row">
          <div className="col-12 text-center">
            <p className="mb-2" style={{ color: '#d0d0d0' }}>
              © {new Date().getFullYear()} HotelMS. Crafted with precision.
            </p>
            <div className="small" style={{ color: '#b0b0b0' }}>
              Spring Boot • React • Modern Design
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

