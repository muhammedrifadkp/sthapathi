// src/components/admin/AdminCareerList.jsx
import React, { useEffect, useState } from 'react';
import '../../assets/styles/addjob.css';

const API_URL = import.meta.env.VITE_BACKEND_URL;

export default function AdminCareerList({ refresh }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/admin/jobs`);
      if (!res.ok) throw new Error('Failed to load jobs');
      const data = await res.json();
      setJobs(data);
      setStatus('');
    } catch (err) {
      console.error(err);
      setStatus('⚠️ Unable to load jobs.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this job?')) return;
    try {
      const res = await fetch(`${API_URL}/admin/jobs/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete job');
      setStatus('✅ Job deleted.');
      fetchJobs();
    } catch (err) {
      console.error(err);
      setStatus('❌ Error deleting job.');
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [refresh]);

  return (
    <div className="container admin-career-list">
      <h2>All Job Openings</h2>
      {status && <div className="status-msg">{status}</div>}
      {loading ? (
        <p>Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <p>No jobs available.</p>
      ) : (
        <table className="job-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Type</th>
              <th>Experience</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>{job.title}</td>
                <td style={{ maxWidth: '300px', whiteSpace: 'pre-wrap' }}>
                  {job.description}
                </td>
                <td>{job.type}</td>
                <td>{job.experience}</td>
                <td>
                  <button
                    className="btn neutral"
                    onClick={() => handleDelete(job.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
