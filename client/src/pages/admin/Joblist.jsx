// src/components/user/UserCareerList.jsx
import React, { useEffect, useState } from 'react';
const API_URL = import.meta.env.VITE_BACKEND_URL;

export default function UserCareerList() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch all applications
  const fetchApplications = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/career`);
      if (!res.ok) throw new Error('Failed to fetch applications');
      const data = await res.json();
      setApplications(data);
    } catch (err) {
      console.error(err);
      setError('⚠️ Unable to load applications.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <div className="container user-career-list">
      <h2>Applications</h2>

      {loading && <p>Loading...</p>}
      {error && <p className="status-msg">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Experience</th>
            <th>CV</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app.id || app._id}>
              <td>{app.name}</td>
              <td>{app.experience}</td>
              <td>
                {app.cv ? (
                  <a
                    href={`${API_URL}/uploads/cv/${app.cv}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View CV
                  </a>
                ) : (
                  'No CV uploaded'
                )}
              </td>
            </tr>
          ))}

          {applications.length === 0 && !loading && (
            <tr>
              <td colSpan="3">No applications submitted yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
