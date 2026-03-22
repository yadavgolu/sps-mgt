import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Public & Authentication Pages
import LandingPage from '../pages/LandingPage';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// Dashboard Pages
import SuperAdminDashboard from '../pages/operations-admin/SuperAdminDashboard';
import AcademicAdminDashboard from '../pages/operations-admin/AcademicAdminDashboard';
import StudentAdminDashboard from '../pages/operations-admin/StudentAdminDashboard';
import FinanceAdminDashboard from '../pages/operations-admin/FinanceAdminDashboard';
import OperationsAdminDashboard from '../pages/operations-admin/OperationsAdminDashboard';
import TeacherDashboard from '../pages/operations-admin/TeacherDashboard';
import StudentDashboard from '../pages/operations-admin/StudentDashboard';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        {/* Default Route: Users will first see the Public Landing Page */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Auth Route: Users will come here when they click "ERP Login" on the Landing Page */}
        <Route path="/login" element={<Login />} />
        
        {/* FIXED: Added the missing closing tag " />" at the end of this line */}
        <Route path="/register" element={<Register />} />
        
        {/* Secure Role-Based Dashboard Routes */}
        <Route path="/super-admin" element={<SuperAdminDashboard />} />
        <Route path="/academic-admin" element={<AcademicAdminDashboard />} />
        <Route path="/student-admin" element={<StudentAdminDashboard />} />
        <Route path="/finance-admin" element={<FinanceAdminDashboard />} />
        <Route path="/operations-admin" element={<OperationsAdminDashboard />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;