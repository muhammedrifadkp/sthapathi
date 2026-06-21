  import React from 'react';
  import Header from '../../components/common/Navbar';
  import { Outlet } from 'react-router-dom';
  import Sidebar from '../../pages/admin/Sidebar';
  import Foooter from '../../components/admin/Foooter';
  import '../../assets/styles/adminlayout.css'; // Make sure to include this CSS file

  function AdminLayout() {
    return (
      <div className="admin-layout">
        <Header />
        <div className="admin-body">  
          <Sidebar />
          <main className="admin-content">
            <Outlet />
          </main>
        </div>
        <Foooter />
      </div>
    );
  }

  export default AdminLayout;
