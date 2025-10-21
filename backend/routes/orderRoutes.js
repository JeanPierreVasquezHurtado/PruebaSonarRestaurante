// backend/routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/:id')
    .get(protect, admin, orderController.getOrderById); // Nueva ruta GET

router.route('/:id/items')
    .post(protect, admin, orderController.addItemToOrder); // Nueva ruta POST

router.patch('/:id/close', protect, admin, orderController.closeOrder);

router.delete('/:orderId/items/:itemId', protect, admin, orderController.removeItemFromOrder);

module.exports = router;