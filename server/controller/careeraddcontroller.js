    const pool = require('../config/db');

// Add new job
const addJob = async (req, res) => {
  try {
    const { title, description, type, experience } = req.body;
    if (!title || !description || !type || !experience) {
      return res.status(400).json({ message: 'All fields required' });
    }

    await pool.query(
      'INSERT INTO jobs (title, description, type, experience) VALUES (?, ?, ?, ?)',
      [title, description, type, experience]
    );

    res.status(201).json({ message: 'Job added successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all jobs
const getJobs = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM jobs ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete a job
const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM jobs WHERE id = ?', [id]);
    res.json({ message: 'Job deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { addJob, getJobs, deleteJob };
