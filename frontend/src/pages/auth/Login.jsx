import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('/super-admin');

  const handleLogin = (e) => {
    e.preventDefault();
    navigate(role);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-logo">SPS School ERP</div>
        <p>Sign in to your account</p>
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input id="email" type="email" className="form-control" placeholder="admin@sps.edu" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" className="form-control" placeholder="••••••••" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="role">Login As (Role)</label>
            <select id="role" className="form-control" value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="/super-admin">Super Admin</option>
              <option value="/academic-admin">Academic Admin</option>
              <option value="/student-admin">Student Admin</option>
              <option value="/finance-admin">Finance Admin</option>
              <option value="/operations-admin">Operations Admin</option>
              <option value="/teacher">Teacher</option>
              <option value="/student">Student</option>
            </select>
          </div>
          
          <button type="submit" className="login-btn">Secure Login</button>
        </form>

        {/* This link now sends the user to the dedicated Register page */}
        <div className="auth-toggle-text">
          Don't have an account?{' '}
          <span className="auth-toggle-link" onClick={() => navigate('/register')}>
            Register here
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;