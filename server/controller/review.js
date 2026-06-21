const db = require('../config/db');

const addreview = async (req, res) => {
  const { name, review, rating } = req.body;
  try {
    const [result] = await db.execute(
      'INSERT INTO reviews (name, review, rating, created_at) VALUES (?, ?, ?, NOW())',
      [name, review, rating]
    );
    res.json({
      id: result.insertId,
      name,
      review,
      rating,
      created_at: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
};

const getreviews = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM reviews ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching reviews' });
  }
};

const deleterview = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.execute('DELETE FROM reviews WHERE id = ?', [id]);
    if (result.affectedRows > 0) {
      res.json({ message: 'Review deleted successfully' });
    } else {
      res.status(404).json({ error: 'Review not found' });
    }
  } catch (err) {
    console.error('Delete review error:', err);
    res.status(500).json({ error: 'Failed to delete review' });
  }
};

const updateriview = async (req, res) => {
  const { id } = req.params;
  const { name, review, rating } = req.body;

  if (!name || !review || rating === undefined) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const [result] = await db.execute(
      'UPDATE reviews SET name = ?, review = ?, rating = ? WHERE id = ?',
      [name, review, rating, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Review not found' });
    }

    res.status(200).json({ message: 'Review updated successfully' });
  } catch (err) {
    console.error('Error updating review:', err);
    res.status(500).json({ message: 'Failed to update review' });
  }
};

const getReviewhandler = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.execute('SELECT * FROM reviews WHERE id = ?', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Review not found' });
    }

    res.status(200).json(rows[0]);
  } catch (err) {
    console.error('Fetch review by ID error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  addreview,
  getreviews,
  deleterview,
  updateriview,
  getReviewhandler
};
