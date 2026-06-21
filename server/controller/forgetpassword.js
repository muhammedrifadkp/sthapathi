const db = require('../config/db'); // MySQL connection
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const { sendResetEmail } = require('../config/resetmail');

dotenv.config();

const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    // 1. Check if admin exists
    const [rows] = await db.execute('SELECT * FROM admins WHERE email = ?', [email]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    const admin = rows[0];

    // 2. Generate JWT token
    const token = jwt.sign({ id: admin.id }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    // ✅ FIX: Use FRONTEND_URL env var instead of hardcoded localhost
    const frontendUrl = process.env.FRONTEND_URL || 'https://sthapathi.co.in';
    const link = `${frontendUrl}/admin/forgot-password/${token}`;

    // 3. Save token in DB
    await db.execute(
      'UPDATE admins SET reset_token = ?, reset_token_expiration = ? WHERE id = ?',
      [token, Date.now() + 60 * 60 * 1000, admin.id]
    );

    // 4. Send reset email
    await sendResetEmail(email, link);

    // 5. Respond to client
    res.status(200).json({ message: 'Reset link sent to your email' });

  } catch (err) {
    console.error('Forgot password error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { forgotPassword };
