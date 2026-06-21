const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config(); // Load .env variables

// Enhanced pool configuration to prevent connection leaks
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 10, // Maximum number of idle connections
  idleTimeout: 60000, // Close idle connections after 60 seconds
  queueLimit: 0,
  multipleStatements: true,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

// Test the connection
pool.getConnection()
  .then(connection => {
    console.log('✅ MySQL pool initialized and connected');
    connection.release(); // Return the connection to the pool
  })
  .catch(err => {
    console.error('❌ MySQL connection error:', err);
  });

// Gracefully close connections on process termination
process.on('SIGTERM', () => {
  console.log('SIGTERM received, closing MySQL pool...');
  pool.end(() => {
    console.log('MySQL pool closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, closing MySQL pool...');
  pool.end(() => {
    console.log('MySQL pool closed');
    process.exit(0);
  });
});

module.exports = pool;