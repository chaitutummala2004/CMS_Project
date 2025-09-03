const express = require('express');
const router = express.Router();

// Example data - replace this with actual database retrieval logic
const orders = [
  { id: '001', status: 'Delivered' },
  { id: '002', status: 'Pending' },
  // More orders...
];

// Route to get user orders
router.get('/my-orders', (req, res) => {
  res.render('my-orders', { title: 'My Orders', orders });
});

module.exports = router;
