// controllers/applicationController.js
const pool = require('../config/db');
const fs = require('fs');
const path = require('path');

// Get all applications
const getApplications = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM job_applications ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create new application
const createApplication = async (req, res) => {
  try {
    // ✅ FIX: destructure email and whatsapp — sent by Career.jsx but were ignored
    const { name, address, qualification, experience, email, whatsapp } = req.body;

    if (!name || !address || !qualification || !experience) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const cvFilename = req.file ? req.file.filename : null;

    // ✅ FIX: include email and whatsapp in INSERT
    await pool.query(
      'INSERT INTO job_applications (name, address, qualification, experience, email, whatsapp, cv) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, address, qualification, experience, email || null, whatsapp || null, cvFilename]
    );

    res.status(201).json({ message: 'Application submitted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete application + remove CV file from disk
const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT cv FROM job_applications WHERE id=?', [id]);
    if (rows.length > 0 && rows[0].cv) {
      const cvPath = path.join(process.cwd(), 'public', 'uploads', 'cv', rows[0].cv);
      if (fs.existsSync(cvPath)) fs.unlinkSync(cvPath);
    }

    await pool.query('DELETE FROM job_applications WHERE id = ?', [id]);
    res.json({ message: 'Application deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getApplications, createApplication, deleteApplication };
