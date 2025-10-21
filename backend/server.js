// backend/server.js
const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

// Importamos nuestras rutas
const menuRoutes = require('./routes/menuRoutes');
const authRoutes = require('./routes/authRoutes');
const reservationsRoutes = require('./routes/reservationsRoutes'); // <-- PLURAL
const tableRoutes = require('./routes/tableRoutes');
const orderRoutes = require('./routes/orderRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();

// Configuración de CORS explícita
const corsOptions = {
  origin: 'http://localhost:5173',
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
  optionsSuccessStatus: 204
};
app.use(cors(corsOptions));

app.use(express.json());

// Servir la carpeta 'uploads' como archivos estáticos
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Rutas de la API
app.use('/api/menu', menuRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/reservations', reservationsRoutes); // <-- ¡CORREGIDO A PLURAL!
app.use('/api/tables', tableRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reports', reportRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Servidor backend corriendo en el puerto ${PORT}`);
});