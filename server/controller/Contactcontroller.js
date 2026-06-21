const db = require('../config/db');

const handleContact = async (req, res) => {
  try {
    // ✅ FIX: destructure ALL fields sent from Contact.jsx
    const { name, email, phone, subject, message } = req.body;

    if (!name || !message) {
      return res.status(400).json({ message: 'Name and message are required.' });
    }

    // ✅ FIX: SQL columns and placeholders now match (5 columns, 5 values)
    await db.execute(
      'INSERT INTO contacts (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      [name, email || null, phone || null, subject || null, message]
    );

    res.status(200).json({ message: 'Message sent successfully!' });
  } catch (err) {
    console.error('Contact error:', err);
    res.status(500).json({ message: 'Something went wrong!' });
  }
};

module.exports = { handleContact };
