import React, { useState } from 'react';
import axios from 'axios';
import '../../assets/styles/adminlogin.css';
import { useNavigate, Link } from 'react-router-dom';

const AdminLogin = () => {
  const [admin, setAdmin] = useState({  email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const API = import.meta.env.VITE_BACKEND_URL


  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!admin.email || !admin.password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      const res = await axios.post(`${API}/admin/login`, {
       
        email: admin.email,
        password: admin.password,
      });

      setSuccess(res.data.message || 'Login successful');
      setError('');
      localStorage.setItem('isAdminAuthenticated', 'true');
      navigate('/admin');

    } catch (err) {
      setSuccess('');
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="admin-login-container">
      <form className="admin-login-form" onSubmit={handleSubmit}>
        <h2>Admin Login</h2>
        <br />
        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={admin.email}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={admin.password}
          onChange={handleChange}
        />

        {/* ✅ Fixed Forgot Password Link */}
        <div style={{ textAlign: 'right', marginBottom: '10px' }}>
          <Link to="/admin/forgot-password" className="forgot-link">Forgot Password?</Link>
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default AdminLogin;
