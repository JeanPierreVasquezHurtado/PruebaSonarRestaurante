// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import MenuPage from './pages/MenuPage'; // <-- Crearemos esta
import ReservationPage from './pages/ReservationPage';
import PublicLayout from './components/PublicLayout';
import OrderDetailPage from './pages/OrderDetailPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Rutas Públicas anidadas dentro de PublicLayout */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/reservar" element={<ReservationPage />} />
        </Route>

        {/* Rutas de Admin y Login (no usan el layout público) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin/*" element={ <ProtectedRoute><AdminDashboard /></ProtectedRoute> } />
        <Route path="/admin/orders/:orderId" element={ <ProtectedRoute><OrderDetailPage /></ProtectedRoute> } />
      </Routes>
    </Router>
  );
}

export default App;