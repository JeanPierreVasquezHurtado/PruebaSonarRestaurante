// src/pages/ReservationManager.jsx
import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import ReservationsList from '../components/ReservationsList';
import { Typography, Box, Paper } from '@mui/material';

function ReservationManager() {
  // 1. Estado para guardar la lista de reservas
  const [reservations, setReservations] = useState([]);

  // 2. useEffect para cargar las reservas cuando el componente se monta
  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const response = await api.get('/api/reservations');
        setReservations(response.data);
      } catch (error) {
        console.error("Error al obtener las reservas:", error);
      }
    };
    fetchReservations();
  }, []); // El array vacío asegura que se ejecute solo una vez

  // 3. Función para manejar la actualización de estado (confirmar/cancelar)
  const handleUpdateReservationStatus = async (id, status) => {
    try {
      await api.patch(`/api/reservations/${id}`, { status });
      // Actualizamos el estado local para que el cambio se vea al instante
      setReservations(reservations.map(res =>
        res.id === id ? { ...res, status: status } : res
      ));
    } catch (error) {
      console.error("Error al actualizar estado de la reserva:", error);
      // Aquí podríamos mostrar una notificación de error al usuario
    }
  };

  const handleCheckIn = async (reservationId) => {
    try {
        await api.post(`/api/reservations/${reservationId}/check-in`);
        // Refrescamos ambas listas para que todo se actualice
        fetchReservations(); 
        // Podríamos también forzar un refresh de la Vista de Salón con un estado global (más avanzado)
        alert('Cliente ha ingresado. La mesa ahora está ocupada.');
    } catch (error) {
        console.error("Error al hacer check-in:", error);
        alert('No se pudo realizar el check-in.');
    }
};

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Gestor de Reservas
      </Typography>
      <Paper sx={{ p: 2 }}> {/* Paper le da un fondo y elevación */}
        <ReservationsList
          reservations={reservations}
          onUpdateStatus={handleUpdateReservationStatus}
          onCheckIn={handleCheckIn}
        />
      </Paper>
    </Box>
  );
}

export default ReservationManager;