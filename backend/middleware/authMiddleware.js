// backend/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const db = require('../config/database');

const protect = async (req, res, next) => {
  let token;

  // 1. Leer el token de la cabecera 'Authorization'
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Obtener el token ('Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6...')
      token = req.headers.authorization.split(' ')[1];

      // 2. Verificar la firma del token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 3. Obtener los datos del usuario desde la BD usando el ID del token
      // y adjuntarlos al objeto 'req' para que las rutas protegidas lo puedan usar
      const [users] = await db.query('SELECT id, name, email, role FROM users WHERE id = ?', [decoded.id]);
      if (users.length === 0) {
        return res.status(401).json({ message: 'No autorizado, usuario no encontrado' });
      }

      req.user = users[0];
      next(); // Si todo está bien, pasar al siguiente middleware o al controlador

    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'No autorizado, token falló' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'No autorizado, no hay token' });
  }
};

// Middleware para verificar si el rol es 'admin'
const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Acceso denegado, no eres administrador' });
  }
};

module.exports = { protect, admin };