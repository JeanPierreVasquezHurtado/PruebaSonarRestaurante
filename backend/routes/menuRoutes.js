// backend/routes/menuRoutes.js
const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
// 1. ¡LA CORRECCIÓN! Importamos el middleware. Usamos destructuring para más limpieza.
const { protect, admin } = require('../middleware/authMiddleware'); 
const upload = require('../config/uploadConfig');

// Rutas públicas
router.get('/', menuController.getAllMenuItems);
router.get('/:id', menuController.getMenuItemById);

// Rutas protegidas para administradores
router.post(
    '/',
    protect,     // Primero verifica que el usuario esté logueado
    admin,       // 2. ¡LA CORRECCIÓN! Luego verifica que el usuario sea 'admin'
    upload.single('image'),
    menuController.createMenuItem
);

router.put(
    '/:id',
    protect,
    admin,       // 2. ¡LA CORRECCIÓN!
    upload.single('image'),
    menuController.updateMenuItem
);

// La ruta de borrado no necesita 'upload', solo la protección
router.delete('/:id', protect, admin, menuController.deleteMenuItem);

// Al final de menuRoutes.js, antes de module.exports
router.patch('/:id/availability', protect, admin, menuController.updateMenuItemAvailability);

module.exports = router;