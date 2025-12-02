import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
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
    setLoading(true);

    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      const user = JSON.parse(localStorage.getItem('user'));
      if (user.role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } else {
      setError(result.message || 'Login failed. Please check your credentials.');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center animated-bg" style={{
      background: 
        'radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.1) 0%, transparent 50%), ' +
        'radial-gradient(circle at 80% 20%, rgba(118, 75, 162, 0.1) 0%, transparent 50%), ' +
        'url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'><rect width=\'100\' height=\'100\' fill=\'%23000\'/><g fill=\'%23667eea\' opacity=\'0.05\'><path d=\'M50 10L55 25L70 25L58 35L63 50L50 42L37 50L42 35L30 25L45 25Z\'/><rect x=\'20\' y=\'70\' width=\'60\' height=\'5\'/></g></svg>")'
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
            <div className="card border-0 morphism neon-glow zoom-in hover-lift" style={{
              borderRadius: '24px',
              border: '1px solid rgba(102, 126, 234, 0.2)'
            }}>
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <h2 className="hero-text mb-3" style={{ fontSize: '2.5rem' }}>WELCOME BACK</h2>
                  <p className="hero-subtitle">Sign in to your account</p>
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
                  <div className="mb-4">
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

                  <div className="mb-4">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Enter your password"
                      value={formData.password}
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
                    {loading ? 'Signing in...' : 'Sign In'}
                  </button>

                  <div className="text-center mb-4">
                    <span className="text-muted">Don't have an account? </span>
                    <Link to="/register" className="text-decoration-none" style={{ color: '#667eea' }}>
                      Create one
                    </Link>
                  </div>

                  <div className="p-3 rounded-3" style={{
                    background: 'rgba(102, 126, 234, 0.1)',
                    border: '1px solid rgba(102, 126, 234, 0.2)'
                  }}>
                    <div className="small text-muted">
                      <div className="fw-bold mb-1">Demo Credentials:</div>
                      <div>Admin: admin@hotel.com / admin123</div>
                    </div>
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

export default Login;

