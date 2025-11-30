const express = require('express');
const router = express.Router();

// Import route modules here
// const apiRoutes = require('./api');

// Define routes
router.get('/', (req, res) => {
  res.json({ message: 'API Routes' });
});

// Mount route modules
// router.use('/api', apiRoutes);

module.exports = router;

