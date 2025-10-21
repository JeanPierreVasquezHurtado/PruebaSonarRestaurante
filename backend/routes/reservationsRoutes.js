// backend/routes/reservationsRoutes.js
const express = require('express');
const router = express.Router();
const reservationsController = require('../controllers/reservationsController');
// 1. ¡LA CORRECCIÓN! Asegúrate de que esta línea esté aquí.
const { protect, admin } = require('../middleware/authMiddleware');

// Ruta pública para crear una reserva
router.post('/', reservationsController.createReservation);

// Rutas protegidas para que el admin vea y gestione las reservas
router.get('/', protect, admin, reservationsController.getAllReservations);
router.patch('/:id', protect, admin, reservationsController.updateReservationStatus);
// Aquí podrías añadir una ruta DELETE para borrar reservas si lo necesitas en el futuro
// router.delete('/:id', protect, admin, reservationsController.deleteReservation);

router.post('/:id/check-in', protect, admin, reservationsController.reservationCheckIn);

module.exports = router;