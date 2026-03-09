const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// Define as rotas HTTP e aponta para as funções do controller
router.post('/', orderController.createOrder);               // POST /order
router.get('/list', orderController.listAllOrders);          // GET /order/list
router.get('/:id', orderController.getOrderById);            // GET /order/:id
router.put('/:id', orderController.updateOrder);             // PUT /order/:id
router.delete('/:id', orderController.deleteOrder);          // DELETE /order/:id

module.exports = router;
