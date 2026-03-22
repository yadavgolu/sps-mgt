import React from 'react';
import { FiBell, FiUser, FiLogOut } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Mock user data mapped to their respective role-based routes
  const userDetails = {
    '/super-admin': { name: 'Principal Sharma', role: 'Super Admin', short: 'Principal' },
    '/academic-admin': { name: 'Dr. Anita', role: 'Academic Admin', short: 'Anita' },
    '/student-admin': { name: 'Mr. Gupta', role: 'Student Admin', short: 'Gupta' },
    '/finance-admin': { name: 'Mr. Vikram', role: 'Finance Admin', short: 'Vikram' },
    '/operations-admin': { name: 'Rajesh Kumar', role: 'Operations Admin', short: 'Rajesh' },
    '/teacher': { name: 'Priya Desai', role: 'Teacher', short: 'Priya' },
    '/student': { name: 'Aarav Patel', role: 'Student', short: 'Aarav' }
  };

  // Determine current user based on active route; defaults to Super Admin if unmatched
  const currentUser = userDetails[location.pathname] || userDetails['/super-admin'];

  // Handle user logout execution
  const handleLogout = () => {
    // Redirect user to the default authentication page
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="nav-welcome">
        Welcome, {currentUser.name} ({currentUser.role})
      </div>
      <div className="nav-actions">
        <button className="icon-btn" title="Notifications">
          <FiBell />
        </button>
        
        <div className="user-profile">
          <div className="avatar"><FiUser /></div>
          <span>{currentUser.short}</span>
        </div>

        {/* Logout Action Button */}
        <button 
          className="icon-btn" 
          onClick={handleLogout} 
          title="Logout"
          style={{ color: 'var(--danger)', marginLeft: '15px', borderLeft: '1px solid #E5E7EB', paddingLeft: '15px' }}
        >
          <FiLogOut />
        </button>
      </div>
    </header>
  );
};

export default Navbar;