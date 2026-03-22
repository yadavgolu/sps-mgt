import React from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    alert('Registration successful! Redirecting to Login...');
    navigate('/login');
  };

  return (
    <div className="login-container">
      <div className="register-card">
        <div className="login-logo">SPS School ERP</div>
        <p style={{ color: '#cbd5e1', fontSize: '14px', marginBottom: '30px' }}>
          Create your portal account
        </p>

        <form onSubmit={handleRegister}>
          {/* 2-Column Row for Names */}
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input type="text" className="form-control" placeholder="John" required />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" className="form-control" placeholder="Doe" required />
            </div>
          </div>

          {/* 2-Column Row for Contact Info */}
          <div className="form-row">
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" className="form-control" placeholder="john@example.com" required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" className="form-control" placeholder="+91 98765 43210" required />
            </div>
          </div>

          <div className="form-group">
            <label>Applying For (Role)</label>
            <select className="form-control" required>
              <option value="">Select a role...</option>
              <option value="student">Student</option>
              <option value="teacher">Teacher / Faculty</option>
              <option value="parent">Parent / Guardian</option>
            </select>
          </div>

          {/* 2-Column Row for Passwords */}
          <div className="form-row">
            <div className="form-group">
              <label>Password</label>
              <input type="password" className="form-control" placeholder="••••••••" required />
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" className="form-control" placeholder="••••••••" required />
            </div>
          </div>

          <button type="submit" className="login-btn" style={{ marginTop: '20px' }}>
            Create Account
          </button>
        </form>

        <div className="auth-toggle-text">
          Already have an account?{' '}
          <span className="auth-toggle-link" onClick={() => navigate('/login')}>
            Login here
          </span>
        </div>
      </div>
    </div>
  );
};

export default Register;