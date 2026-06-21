// server.js

// ✅ MUST be first — load env vars before any module that reads process.env
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const compression = require('compression'); // ✅ gzip all responses
const bodyParser = require('body-parser');
const fileUpload = require('express-fileupload');
const path = require('path');

const adminRoute = require('./routes/Adminroutes');
const userRoute = require('./routes/Userroutes');
const db = require('./config/db'); // DB pool

const app = express();

// ✅ Gzip compression — reduces response size by 60–80%
// Apply BEFORE all routes and static file serving
app.use(compression({
  level: 6,           // balanced speed vs ratio (1=fastest, 9=smallest)
  threshold: 1024,    // only compress responses > 1KB
  filter: (req, res) => {
    // Don't compress already-compressed formats
    if (req.headers['x-no-compression']) return false;
    return compression.filter(req, res);
  }
}));

// ✅ CORS — includes www subdomain for production
const corsOptions = {
  origin: [
    'https://sthapathi.co.in',
    'https://www.sthapathi.co.in',
    'http://localhost:5173',
    'http://localhost:5174'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));

// ✅ Serve static uploads with aggressive caching headers
app.use('/uploads', express.static(path.join(process.cwd(), 'public/uploads'), {
  maxAge: '30d',          // browser caches images for 30 days
  immutable: true,        // tell browser the file never changes (use versioned names)
  etag: true,             // ETag for conditional GET (304 Not Modified)
  lastModified: true,
  setHeaders: (res, filePath) => {
    res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
    res.setHeader('Vary', 'Accept-Encoding');
  }
}));

// ✅ Body parsers
app.use(express.json({ limit: '50mb' }));
app.use(bodyParser.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// ✅ File upload middleware
app.use(fileUpload({
  useTempFiles: false,
  limits: { fileSize: 50 * 1024 * 1024 },
  abortOnLimit: true,
  createParentPath: true
}));

// Attach db to req
app.use((req, res, next) => {
  req.db = db;
  next();
});

// Health check
app.get('/', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.send('✅ Sthapathi API is running');
});

// Routes
app.use('/admin', adminRoute);
app.use('/', userRoute);

// Global error handler
app.use((err, req, res, next) => {
  console.error('❌ Unhandled error:', err);
  return res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

// Start server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => { console.log('Process terminated'); process.exit(0); });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  server.close(() => { console.log('Process terminated'); process.exit(0); });
});