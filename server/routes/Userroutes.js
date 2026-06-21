const express = require('express');
const router = express.Router();

const { handleContact } = require('../controller/Contactcontroller');

router.post('/sthapathi/contact', handleContact);

module.exports = router;
