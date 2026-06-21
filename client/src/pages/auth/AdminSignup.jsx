  import React, { useState } from 'react';
  import axios from 'axios';
  import '../../assets/styles/adminlogin.css'; // reuse your login styles
  import { useNavigate } from 'react-router-dom';

  const AdminSignup = () => {
    const [admin, setAdmin] = useState({ email: '', password: '' });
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
        const res = await axios.post(`${API}/admin/signup`, {
          email: admin.email,
          password: admin.password,
        });

        setSuccess(res.data.message || 'Signup successful');
        setError('');
        setTimeout(() => navigate('/admin/login'), 2000); // redirect to login
      } catch (err) {
        setSuccess('');
        setError(err.response?.data?.message || 'Signup failed');
      }
    };

    return (
      <div className="admin-login-container">
        <form className="admin-login-form" onSubmit={handleSubmit}>
          <h2>Admin Signup</h2>
          <br />
          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={admin.email}
            onChange={handleChange}
          />
          <br /><br />

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={admin.password}
            onChange={handleChange}
          />
          <br /><br />

          <button type="submit">Sign Up</button>
        </form>
      </div>
    );
  };

  export default AdminSignup;
