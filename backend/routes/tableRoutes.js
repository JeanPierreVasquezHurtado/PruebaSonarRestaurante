// backend/routes/tableRoutes.js
const express = require('express');
const router = express.Router();
const tableController = require('../controllers/tableController');
const { protect, admin } = require('../middleware/authMiddleware');

// /api/tables
router.route('/')
  .get(protect, admin, tableController.getAllTables) // Solo admin puede ver la lista
  .post(protect, admin, tableController.createTable); // Solo admin puede crear

// /api/tables/:id
router.route('/:id')
  .put(protect, admin, tableController.updateTable) // Solo admin puede actualizar
  .delete(protect, admin, tableController.deleteTable);
  
router.get('/availability', tableController.checkAvailability);// Solo admin puede borrar

router.get('/status', protect, admin, tableController.getTableStatuses);

module.exports = router;