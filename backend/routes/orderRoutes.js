const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrderById,
  getOrderByNumber,
  updateOrderStatus,
  deleteOrder,
} = require('../controllers/orderController');

router.post('/', createOrder);
router.get('/number/:orderNumber', getOrderByNumber);
router.get('/', getOrders);
router.get('/:id', getOrderById);

router.put('/:id/status', updateOrderStatus);
router.delete('/:id', deleteOrder);

module.exports = router;
