import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    const result = await register(formData.name, formData.email, formData.password);
    
    if (result.success) {
      navigate('/login');
    } else {
      setError(result.message || 'Registration failed. Please try again.');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center animated-bg" style={{
      background: 
        'radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.1) 0%, transparent 50%), ' +
        'radial-gradient(circle at 80% 20%, rgba(118, 75, 162, 0.1) 0%, transparent 50%), ' +
        'url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 120 120\'><rect width=\'120\' height=\'120\' fill=\'%23000\'/><g fill=\'%23764ba2\' opacity=\'0.06\'><rect x=\'10\' y=\'10\' width=\'20\' height=\'40\'/><rect x=\'40\' y=\'15\' width=\'20\' height=\'40\'/><rect x=\'70\' y=\'10\' width=\'20\' height=\'40\'/><rect x=\'100\' y=\'15\' width=\'20\' height=\'40\'/><circle cx=\'30\' cy=\'80\' r=\'5\'/><circle cx=\'60\' cy=\'80\' r=\'5\'/><circle cx=\'90\' cy=\'80\' r=\'5\'/></g></svg>")'
    }}>
      <div className="particles">
        {[...Array(15)].map((_, i) => (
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
        <div className="row justify-content-center">
          <div className="col-md-5 col-lg-4">
            <div className="card border-0 morphism neon-glow slide-up hover-lift" style={{
              borderRadius: '24px',
              border: '1px solid rgba(102, 126, 234, 0.2)'
            }}>
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <h2 className="hero-text mb-3" style={{ fontSize: '2.5rem' }}>CREATE ACCOUNT</h2>
                  <p className="hero-subtitle">Join us today</p>
                </div>
                
                {error && (
                  <div className="alert alert-danger border-0" style={{
                    background: 'rgba(220, 53, 69, 0.1)',
                    color: '#ff6b6b',
                    borderRadius: '12px'
                  }}>
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      minLength={3}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Min 6 characters"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      minLength={6}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-control"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100 mb-4 neon-glow"
                    disabled={loading}
                    style={{ padding: '1rem', fontSize: '1.1rem', fontWeight: '600' }}
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </button>

                  <div className="text-center">
                    <span className="text-muted">Already have an account? </span>
                    <Link to="/login" className="text-decoration-none" style={{ color: '#667eea' }}>
                      Sign in
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

