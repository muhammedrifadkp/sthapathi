const bcrypt = require('bcryptjs');
const sqlconnect = require('../config/db'); // Your DB connection

const adminLoginHandler = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Fetch admin from DB
    const [rows] = await sqlconnect.execute('SELECT * FROM admins WHERE email = ?', [email]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    const admin = rows[0];

    // Check password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    // ✅ Optional: generate JWT token
    // const jwt = require('jsonwebtoken');
    // const token = jwt.sign({ id: admin.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.status(200).json({
      message: 'Login successful',
      adminId: admin.id,
      // token, // uncomment if using JWT
    });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { adminLoginHandler };
