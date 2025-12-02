import React from 'react';

const AboutUs = () => {
  return (
    <div className="min-vh-100 animated-bg">
      <div className="particles">
        {[...Array(18)].map((_, i) => (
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
      <section className="position-relative" style={{
        background: 'radial-gradient(circle at 30% 40%, rgba(102, 126, 234, 0.15) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(118, 75, 162, 0.15) 0%, transparent 50%)',
        padding: '8rem 0 6rem'
      }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h1 className="hero-text mb-4 floating">ABOUT US</h1>
              <p className="hero-subtitle mb-5">Your trusted partner in luxury hospitality</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-5">
        <div className="row">
          <div className="col-12 mb-5">
            <div className="text-center">
              <h2 className="fw-bold mb-4 text-shimmer" style={{ fontSize: '2.5rem' }}>Who We Are</h2>
              <p className="lead" style={{ color: '#e0e0e0', maxWidth: '800px', margin: '0 auto' }}>
                HotelMS is a comprehensive platform designed to redefine luxury hospitality. 
                We provide seamless experiences for finding and booking exceptional hotels across multiple cities.
              </p>
            </div>
          </div>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-lg-4 col-md-6">
            <div className="card h-100 text-center morphism neon-glow bounce-in hover-lift">
              <div className="card-body p-4">
                <div className="mb-4" style={{ fontSize: '3rem' }}>🏨</div>
                <h5 className="card-title fw-bold mb-3" style={{ color: '#ffffff' }}>Wide Selection</h5>
                <p className="card-text" style={{ color: '#d0d0d0' }}>
                  Choose from hundreds of luxury hotels across major cities. Find the perfect accommodation for your needs.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="card h-100 text-center morphism neon-glow bounce-in hover-lift" style={{ animationDelay: '0.2s' }}>
              <div className="card-body p-4">
                <div className="mb-4" style={{ fontSize: '3rem' }}>💰</div>
                <h5 className="card-title fw-bold mb-3" style={{ color: '#ffffff' }}>Best Prices</h5>
                <p className="card-text" style={{ color: '#d0d0d0' }}>
                  Competitive prices for all room types. Transparent pricing with no hidden charges.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="card h-100 text-center morphism neon-glow bounce-in hover-lift" style={{ animationDelay: '0.4s' }}>
              <div className="card-body p-4">
                <div className="mb-4" style={{ fontSize: '3rem' }}>🔒</div>
                <h5 className="card-title fw-bold mb-3" style={{ color: '#ffffff' }}>Secure Booking</h5>
                <p className="card-text" style={{ color: '#d0d0d0' }}>
                  Industry-standard encryption protects your personal and payment information.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-md-6">
            <div className="card morphism h-100">
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-3 gradient-text">Our Mission</h5>
                <p className="card-text" style={{ color: '#e0e0e0' }}>
                  To provide a user-friendly platform that connects travelers with exceptional 
                  accommodations while empowering administrators with efficient management tools.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card morphism h-100">
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-3 gradient-text">Our Vision</h5>
                <p className="card-text" style={{ color: '#e0e0e0' }}>
                  To become the leading luxury hospitality platform, known for reliability, 
                  excellence, and innovative solutions that benefit both guests and owners.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-md-6">
            <div className="card morphism neon-glow" style={{
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2))',
              border: '1px solid rgba(102, 126, 234, 0.3)'
            }}>
              <div className="card-body text-center p-5">
                <h3 className="text-shimmer mb-5" style={{ fontSize: '2rem' }}>Why Choose Us?</h3>
                <div className="row">
                  <div className="col-6 mb-4">
                    <div className="floating">
                      <h5 className="fw-bold" style={{ color: '#ffffff' }}>24/7 Support</h5>
                      <p style={{ color: '#d0d0d0' }}>Round-the-clock service</p>
                    </div>
                  </div>
                  <div className="col-6 mb-4">
                    <div className="floating" style={{ animationDelay: '0.2s' }}>
                      <h5 className="fw-bold" style={{ color: '#ffffff' }}>Easy Booking</h5>
                      <p style={{ color: '#d0d0d0' }}>Simple process</p>
                    </div>
                  </div>
                  <div className="col-6 mb-4">
                    <div className="floating" style={{ animationDelay: '0.4s' }}>
                      <h5 className="fw-bold" style={{ color: '#ffffff' }}>Multiple Cities</h5>
                      <p style={{ color: '#d0d0d0' }}>Major locations</p>
                    </div>
                  </div>
                  <div className="col-6 mb-4">
                    <div className="floating" style={{ animationDelay: '0.6s' }}>
                      <h5 className="fw-bold" style={{ color: '#ffffff' }}>Luxury Options</h5>
                      <p style={{ color: '#d0d0d0' }}>Premium stays</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="card morphism neon-glow h-100">
              <div className="card-body p-5">
                <h3 className="gradient-text mb-4 text-center" style={{ fontSize: '2rem' }}>Meet Our Developers</h3>
                <div className="d-flex flex-column gap-3">
                  <div className="p-3 rounded-3" style={{ background: 'rgba(102, 126, 234, 0.1)' }}>
                    <h6 className="fw-bold mb-1" style={{ color: '#ffffff' }}>Shamal Bhujbal</h6>
                    <a href="mailto:shamalbhujbal.cmaug25@gmail.com" className="text-decoration-none" style={{ color: '#667eea', fontSize: '0.9rem' }}>shamalbhujbal.cmaug25@gmail.com</a>
                  </div>
                  <div className="p-3 rounded-3" style={{ background: 'rgba(118, 75, 162, 0.1)' }}>
                    <h6 className="fw-bold mb-1" style={{ color: '#ffffff' }}>Ishan Raizada</h6>
                    <a href="mailto:ishan.raizada.cmaug25@gmail.com" className="text-decoration-none" style={{ color: '#764ba2', fontSize: '0.9rem' }}>ishan.raizada.cmaug25@gmail.com</a>
                  </div>
                  <div className="p-3 rounded-3" style={{ background: 'rgba(240, 147, 251, 0.1)' }}>
                    <h6 className="fw-bold mb-1" style={{ color: '#ffffff' }}>Manish Chaudhari</h6>
                    <a href="mailto:Manish.Chaudhari.cmaug25@gmail.com" className="text-decoration-none" style={{ color: '#f093fb', fontSize: '0.9rem' }}>Manish.Chaudhari.cmaug25@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;