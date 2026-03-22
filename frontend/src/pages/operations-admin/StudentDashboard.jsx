import React from 'react';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { FiUploadCloud } from 'react-icons/fi';

const StudentDashboard = () => {
  const stats = [
    { title: "My Attendance", value: "88%", fill: "88%", color: "var(--success)" },
    { title: "Pending Assignments", value: "2", fill: "20%", color: "var(--warning)" },
    { title: "Upcoming Tests", value: "1", fill: "10%", color: "var(--danger)" },
    { title: "Unread Notices", value: "3", fill: "30%", color: "var(--primary)" }
  ];

  const assignments = [
    { subject: "Mathematics", topic: "Algebra Equations", deadline: "15 March 2026", status: "Pending" },
    { subject: "Science", topic: "Cell Structure", deadline: "10 March 2026", status: "Submitted" }
  ];

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        <div className="dashboard-container">
          <div className="dashboard-header">
            <div>
              <h1>Student Dashboard</h1>
              <p style={{color: 'var(--text-muted)'}}>View marks, submit assignments, and check notices.</p>
            </div>
            <button className="btn-primary"><FiUploadCloud /> Submit Assignment</button>
          </div>

          <div className="cards-grid">
            {stats.map((stat, i) => (
              <div className="stat-card" key={i}>
                <span className="stat-title">{stat.title}</span><span className="stat-value">{stat.value}</span>
                <div className="stat-indicator"><div className="indicator-fill" style={{ width: stat.fill, backgroundColor: stat.color }}></div></div>
              </div>
            ))}
          </div>

          <div className="table-container">
            <h3>Recent Assignments</h3>
            <table className="data-table">
              <thead>
                <tr><th>Subject</th><th>Topic</th><th>Deadline</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {assignments.map((task, i) => (
                  <tr key={i}>
                    <td>{task.subject}</td><td>{task.topic}</td><td>{task.deadline}</td>
                    <td><span className={task.status === 'Submitted' ? 'badge approved' : 'badge pending'}>{task.status}</span></td>
                    <td><button className="action-btn">View Details</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};
export default StudentDashboard;