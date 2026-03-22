import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

// Importing a comprehensive set of icons for various operational features
import { 
  FiHome, FiShield, FiUsers, FiSettings, FiActivity, 
  FiBookOpen, FiCalendar, FiFileText, FiUserPlus, FiList, 
  FiTrendingUp, FiDollarSign, FiCreditCard, FiAlertCircle, 
  FiPieChart, FiTool, FiTruck, FiBell, FiCheckSquare, 
  FiUploadCloud, FiEdit3, FiAward, FiMail 
} from 'react-icons/fi';

const Sidebar = () => {
  // useLocation hooks gives us the current URL path
  const location = useLocation();

  // Define unique, role-specific sidebar navigation menus
  // Note: '#' is used for dummy links that are not yet developed
  const sidebarMenus = {
    '/super-admin': [
      { path: '/super-admin', name: 'System Overview', icon: <FiHome /> },
      { path: '#role-management', name: 'Role Management', icon: <FiShield /> },
      { path: '#system-logs', name: 'System Logs', icon: <FiActivity /> },
      { path: '#global-settings', name: 'Global Settings', icon: <FiSettings /> }
    ],
    '/academic-admin': [
      { path: '/academic-admin', name: 'Academic Home', icon: <FiHome /> },
      { path: '#teachers', name: 'Teacher Directory', icon: <FiUsers /> },
      { path: '#syllabus', name: 'Subjects & Syllabus', icon: <FiBookOpen /> },
      { path: '#timetable', name: 'Master Timetable', icon: <FiCalendar /> },
      { path: '#exams', name: 'Examination Dept', icon: <FiFileText /> }
    ],
    '/student-admin': [
      { path: '/student-admin', name: 'Admissions Home', icon: <FiHome /> },
      { path: '#new-admission', name: 'New Admissions', icon: <FiUserPlus /> },
      { path: '#directory', name: 'Student Directory', icon: <FiList /> },
      { path: '#promotions', name: 'Promotions', icon: <FiTrendingUp /> },
      { path: '#parents', name: 'Parent Comms', icon: <FiUsers /> }
    ],
    '/finance-admin': [
      { path: '/finance-admin', name: 'Finance Home', icon: <FiHome /> },
      { path: '#structures', name: 'Fee Structures', icon: <FiDollarSign /> },
      { path: '#collection', name: 'Fee Collection', icon: <FiCreditCard /> },
      { path: '#defaulters', name: 'Defaulters List', icon: <FiAlertCircle /> },
      { path: '#payroll', name: 'Payroll & Expenses', icon: <FiPieChart /> }
    ],
    '/operations-admin': [
      { path: '/operations-admin', name: 'Operations Home', icon: <FiHome /> },
      { path: '#infrastructure', name: 'Infrastructure', icon: <FiTool /> },
      { path: '#transport', name: 'Transport Management', icon: <FiTruck /> },
      { path: '#events', name: 'Events Calendar', icon: <FiCalendar /> },
      { path: '#notice-board', name: 'Notice Board', icon: <FiBell /> }
    ],
    '/teacher': [
      { path: '/teacher', name: 'My Dashboard', icon: <FiHome /> },
      { path: '#my-classes', name: 'My Classes', icon: <FiUsers /> },
      { path: '#attendance', name: 'Attendance Entry', icon: <FiCheckSquare /> },
      { path: '#materials', name: 'Study Materials', icon: <FiUploadCloud /> },
      { path: '#assignments', name: 'Assignments', icon: <FiEdit3 /> }
    ],
    '/student': [
      { path: '/student', name: 'My Dashboard', icon: <FiHome /> },
      { path: '#profile', name: 'My Profile', icon: <FiUsers /> },
      { path: '#my-attendance', name: 'Attendance', icon: <FiCheckSquare /> },
      { path: '#report-cards', name: 'Report Cards', icon: <FiAward /> },
      { path: '#leave', name: 'Leave Application', icon: <FiMail /> }
    ]
  };

  // Determine which menu to display based on the current active route
  // If the path doesn't match exactly, fallback to super-admin (or return empty array)
  const currentMenu = sidebarMenus[location.pathname] || sidebarMenus['/super-admin'];

  // Helper function to extract a readable role title for the sidebar header
  const getMenuTitle = () => {
    switch (location.pathname) {
      case '/super-admin': return 'SUPER ADMIN';
      case '/academic-admin': return 'ACADEMIC ADMIN';
      case '/student-admin': return 'STUDENT ADMIN';
      case '/finance-admin': return 'FINANCE ADMIN';
      case '/operations-admin': return 'OPERATIONS';
      case '/teacher': return 'TEACHER PORTAL';
      case '/student': return 'STUDENT PORTAL';
      default: return 'MAIN MENU';
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        SPS School ERP
      </div>
      
      <ul className="sidebar-menu">
        {/* Dynamic section title based on active role */}
        <li style={{ padding: '15px 24px 5px', fontSize: '12px', color: '#6B7280', fontWeight: 'bold', textTransform: 'uppercase' }}>
          {getMenuTitle()}
        </li>
        
        {/* Render only the menu items applicable to the current role */}
        {currentMenu.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            // NavLink automatically applies the 'active' class to the matched URL
            className={({ isActive }) => isActive && link.path === location.pathname ? "sidebar-item active" : "sidebar-item"}
          >
            {link.icon} 
            <span>{link.name}</span>
          </NavLink>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;