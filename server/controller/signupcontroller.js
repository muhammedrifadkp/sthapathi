const bcrypt = require('bcryptjs');
const sqlconnect = require('../config/db'); // ✅ MySQL connection

const signupHandler = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Check if admin already exists
    const [rows] = await sqlconnect.execute(
      'SELECT * FROM admins WHERE email = ?',
      [email]
    );

    if (rows.length > 0) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Insert new admin into MySQL
    await sqlconnect.execute(
      'INSERT INTO admins (email, password) VALUES (?, ?)',
      [email, hashedPassword]
    );

    res.status(201).json({ message: 'Admin registered successfully' });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ message: 'Signup failed', error: err.message });
  }
};

module.exports = { signupHandler };
