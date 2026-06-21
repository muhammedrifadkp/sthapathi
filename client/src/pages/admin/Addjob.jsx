// src/components/admin/AdminCareerAdd.jsx
import React, { useState } from 'react';
import '../../assets/styles/addjob.css';
import AdminCareerList from './Careerlist';

const API_URL = import.meta.env.VITE_BACKEND_URL;

export default function AdminCareerAdd() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: '',
    experience: ''
  });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [refreshList, setRefreshList] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.type || !formData.experience) {
      setStatus('⚠️ Please fill all fields.');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/admin/jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!res.ok) throw new Error('Failed to add job');

      setStatus('✅ Job added successfully');
      setFormData({ title: '', description: '', type: '', experience: '' });
      setRefreshList(!refreshList); // refresh job list
    } catch (err) {
      console.error(err);
      setStatus('❌ Error adding job.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="container admin-career-add">
        <h2>Add New Job Opening</h2>
        {status && <div className="status-msg">{status}</div>}
        <form className="career-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Job Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. React Developer"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="Brief job description..."
            />
          </div>

          <div className="form-group">
            <label>Job Type</label>
            <input
              type="text"
              name="type"
              value={formData.type}
              onChange={handleChange}
              placeholder="e.g. Full-time"
            />
          </div>

          <div className="form-group">
            <label>Experience</label>
            <input
              type="text"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              placeholder="e.g. 2-3 years"
            />
          </div>

          <button className="btn primary" type="submit" disabled={loading}>
            {loading ? 'Adding…' : 'Add Job'}
          </button>
        </form>
      </div>

      <AdminCareerList refresh={refreshList} />
    </>
  );
}
