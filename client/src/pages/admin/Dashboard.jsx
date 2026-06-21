// src/layouts/AdminLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
// import Sidebar from './Sidebar';
import '../assets/styles/adminlayout.css'; // Optional CSS for layout

const AdminLayout = () => {
  return (
    <div className="admin-container">
      {/* <Sidebar/> */}
      <h1>welcome to admin pages  </h1>
        <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
