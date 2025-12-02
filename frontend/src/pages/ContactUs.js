import React, { useState } from 'react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="min-vh-100 animated-bg">
      <div className="particles">
        {[...Array(16)].map((_, i) => (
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
        background: 'radial-gradient(circle at 40% 20%, rgba(102, 126, 234, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(118, 75, 162, 0.15) 0%, transparent 50%)',
        padding: '8rem 0 6rem'
      }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h1 className="hero-text mb-4 floating">CONTACT US</h1>
              <p className="hero-subtitle mb-5">We'd love to hear from you. Let's connect!</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card morphism neon-glow zoom-in hover-lift">
              <div className="card-header border-0" style={{ background: 'transparent' }}>
                <h4 className="fw-bold gradient-text mb-0">Send us a Message</h4>
              </div>
              <div className="card-body p-4">
                {submitted && (
                  <div className="alert alert-success border-0 mb-4" style={{
                    background: 'rgba(25, 135, 84, 0.15)',
                    color: '#20c997',
                    borderRadius: '12px'
                  }}>
                    Thank you for contacting us! We'll get back to you soon.
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          className="form-control"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          className="form-control"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          className="form-control"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Subject</label>
                        <input
                          type="text"
                          name="subject"
                          className="form-control"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Message</label>
                    <textarea
                      rows={5}
                      name="message"
                      className="form-control"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary neon-glow" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card morphism mb-4 bounce-in hover-lift">
              <div className="card-body p-4">
                <h5 className="fw-bold gradient-text mb-3">Developers</h5>
                <div className="mt-4">
                  <p className="mb-2">
                    <span style={{ color: '#667eea' }}>✉️</span>
                    <a href="mailto:shamalbhujbal.cmaug25@gmail.com" className="text-decoration-none ms-2" style={{ color: '#d0d0d0' }}>shamalbhujbal.cmaug25@gmail.com</a>
                  </p>
                  <p className="mb-2">
                    <span style={{ color: '#667eea' }}>✉️</span>
                    <a href="mailto:ishan.raizada.cmaug25@gmail.com" className="text-decoration-none ms-2" style={{ color: '#d0d0d0' }}>ishan.raizada.cmaug25@gmail.com</a>
                  </p>
                  <p className="mb-2">
                    <span style={{ color: '#667eea' }}>✉️</span>
                    <a href="mailto:Manish.Chaudhari.cmaug25@gmail.com" className="text-decoration-none ms-2" style={{ color: '#d0d0d0' }}>Manish.Chaudhari.cmaug25@gmail.com</a>
                  </p>
                </div>
              </div>
            </div>

            <div className="card morphism bounce-in hover-lift">
              <div className="card-body p-4">
                <h5 className="fw-bold gradient-text mb-3">Follow Us</h5>
                <div className="d-flex gap-3">
                  <a href="#" className="btn btn-outline-primary btn-sm neon-glow">Facebook</a>
                  <a href="#" className="btn btn-outline-primary btn-sm neon-glow">Twitter</a>
                  <a href="#" className="btn btn-outline-primary btn-sm neon-glow">Instagram</a>
                  <a href="#" className="btn btn-outline-primary btn-sm neon-glow">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

