// src/components/admin/Sidebar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../../assets/styles/sidebar.css';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    localStorage.removeItem('isAdminAuthenticated');
    navigate('/admin/login');
    setIsOpen(false);
  };

  // Auto close on route change (especially useful for mobile)
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      <div className="topbar">
        <div className="logo">Admin</div>
        <div className="hamburger" onClick={toggleSidebar}>
          &#9776;
        </div>
      </div>

      <aside className={`sidebar ${isOpen ? 'show' : ''}`}>
        <h2>Admin Panel</h2>
        <ul>
          <li><Link to="/admin">Dashboard</Link></li>
          <li><Link to="/admin/project">Add Project</Link></li>
          <li><Link to="/admin/allproject">All Projects</Link></li>
          <li><Link to="/admin/add-review">Add Review</Link></li>
          <li><Link to="/admin/get-reviews">All Reviews</Link></li>
          <li><Link to="/admin/add-career">Manage Career</Link></li>
          <li><Link to="/admin/allcareer">Manage Application</Link></li>



          <li onClick={handleLogout} style={{ cursor: 'pointer', color: 'red' }}>
            Logout
          </li>
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;
