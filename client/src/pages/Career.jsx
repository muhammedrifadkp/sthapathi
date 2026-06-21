// src/components/user/UserCareerList.jsx
import React, { useEffect, useState } from 'react';
import '../assets/styles/career.css';

const API_URL = import.meta.env.VITE_BACKEND_URL;

export default function UserCareerList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    qualification: '',
    experience: '',
    email: '',
    whatsapp: '',
    cv: null
  });

  // Fetch jobs
  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetch(`${API_URL}/admin/jobs`);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.error('Error fetching jobs:', err);
      setError('⚠️ Unable to load job openings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setFormData({
      name: '',
      address: '',
      qualification: '',
      experience: '',
      email: '',
      whatsapp: '',
      cv: null
    });
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'cv') {
      setFormData(prev => ({ ...prev, cv: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate required fields
    if (!formData.name || !formData.address || !formData.qualification || !formData.experience || !formData.email || !formData.whatsapp) {
      alert("Please fill all fields including Email and WhatsApp number");
      return;
    }

    const submitData = new FormData();
    submitData.append('job_id', selectedJob.id || selectedJob._id);
    submitData.append('name', formData.name);
    submitData.append('address', formData.address);
    submitData.append('qualification', formData.qualification);
    submitData.append('experience', formData.experience);
    submitData.append('email', formData.email);
    submitData.append('whatsapp', formData.whatsapp);
    if (formData.cv) submitData.append('cv', formData.cv);

    try {
      const res = await fetch(`${API_URL}/admin/career`, {
        method: 'POST',
        body: submitData
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to submit application');
      alert('✅ Application submitted successfully!');
      handleCloseModal();
    } catch (err) {
      console.error(err);
      alert(`❌ ${err.message}`);
    }
  };

  return (
    <div className="container user-career-list">
      <h2>Current Job Openings</h2>

      {loading && <p>Loading jobs...</p>}
      {error && <div className="status-msg">{error}</div>}
      {!loading && jobs.length === 0 && !error && <p>No job openings available.</p>}

      {!loading && jobs.length > 0 && (
        <div className="job-cards">
          {jobs.map((job, index) => (
            <div className="job-card" key={job.id || job._id || index}>
              <h3>{job.title || 'Untitled Position'}</h3>
              <p><strong>Type:</strong> {job.type || 'Not specified'}</p>
              <p><strong>Experience:</strong> {job.experience || 'Not specified'}</p>
              <button className="apply-btn" onClick={() => handleApplyClick(job)}>
                📧 Apply Now
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3>Apply for: {selectedJob.title}</h3>
            <form onSubmit={handleSubmit} className="apply-form">
              <label>
                Name:
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />
              </label>

              <label>
                Address:
                <textarea name="address" value={formData.address} onChange={handleChange} required></textarea>
              </label>

              <label>
                Qualification:
                <input type="text" name="qualification" value={formData.qualification} onChange={handleChange} required />
              </label>

              <label>
                Experience:
                <input type="text" name="experience" value={formData.experience} onChange={handleChange} required />
              </label>

              <label>
                Email:
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
              </label>

              <label>
                WhatsApp Number:
                <input type="text" name="whatsapp" value={formData.whatsapp} onChange={handleChange} required />
              </label>

              <label>
                Upload CV:
                <input type="file" name="cv" accept=".pdf,.doc,.docx" onChange={handleChange} />
              </label>

              <div className="form-buttons">
                <button type="submit" className="submit-btn">Submit</button>
                <button type="button" className="cancel-btn" onClick={handleCloseModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
