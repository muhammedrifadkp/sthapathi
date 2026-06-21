// routes/index.js
const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');

// -------------------- Controllers --------------------
const { adminLoginHandler } = require('../controller/Logincontroller');
const { signupHandler } = require('../controller/signupcontroller');

const {
  addProductHandler,
  deleteProductHandler,
  findAllProductsHandler,
  findByCategoryHandler,
  getProductByIdHandler,
  updateProductHandler
} = require('../controller/Productcontroller');

const mailhandler = require('../controller/mailcontroller');
const { forgotPassword } = require('../controller/forgetpassword');
const { resetPassword } = require('../controller/resetpassword');

const {
  addreview,
  deleterview,
  getReviewhandler,
  getreviews,
  updateriview
} = require('../controller/review');

const {
  getApplications,
  createApplication,
  deleteApplication
} = require('../controller/jobcontroller');

const {
  deleteJob,
  getJobs,
  addJob
} = require('../controller/careeraddcontroller');

// -------------------- Multer Setup for CV Upload --------------------
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'public', 'uploads', 'cv'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// -------------------- Auth Routes --------------------
router.post('/signup', signupHandler);
router.post('/login', adminLoginHandler);

// -------------------- Product Routes --------------------
router.post('/addproduct', addProductHandler);
router.get('/allproduct', findAllProductsHandler);
router.get('/category/:category', findByCategoryHandler);
router.get('/products/:id', getProductByIdHandler);
router.put('/products/:id', updateProductHandler);
router.delete('/products/:id', deleteProductHandler);

// -------------------- Email Routes --------------------
router.post('/send-email', mailhandler);

// -------------------- Password Routes --------------------
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);

// -------------------- Review Routes --------------------
router.post('/add-review', addreview);
router.get('/get-reviews', getreviews);
router.get('/reviews/:id', getReviewhandler); // Fetch single review
router.put('/edit-review/:id', updateriview);  // Update review
router.delete('/delete-review/:id', deleterview); // Delete review

// -------------------- Job Application Routes --------------------
// Public: list all applications
router.get('/career', getApplications);

// User/admin: submit new application (with CV upload)
router.post('/career', upload.single('cv'), createApplication);

// Admin: delete application
router.delete('/career/:id', deleteApplication);

// -------------------- Admin Job Management --------------------
// Add new job
router.post('/jobs', addJob);

// Get all jobs
router.get('/jobs', getJobs);

// Delete a job
router.delete('/jobs/:id', deleteJob);

module.exports = router;
