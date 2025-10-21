// frontend/src/pages/ReservationPage.jsx
import React, { useState } from 'react';
import api from '../api/axiosConfig';
import dayjs from 'dayjs';

// Importaciones de MUI
import { Typography, Box, Grid, TextField, Button, Paper, CircularProgress, Alert } from '@mui/material';
import { DatePicker, TimePicker } from '@mui/x-date-pickers';
import TableRestaurantIcon from '@mui/icons-material/TableRestaurant';

function ReservationPage() {
  // Estado para el primer paso (buscar disponibilidad)
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [guests, setGuests] = useState('');

  // Estado para el segundo paso (resultados y datos del cliente)
  const [availableTables, setAvailableTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1); // Controla en qué paso de la reserva estamos

  // Estado para el tercer paso (datos del cliente)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleCheckAvailability = async () => {
    setLoading(true);
    setError('');
    setAvailableTables([]);
    setSelectedTable(null);

    const params = {
      date: dayjs(date).format('YYYY-MM-DD'),
      time: dayjs(time).format('HH:mm'),
      guests,
    };

    try {
      const response = await api.get('/api/tables/availability', { params });
      setAvailableTables(response.data);
      setStep(2); // Pasar al siguiente paso para mostrar las mesas
    } catch (err) {
      setError('Error al buscar disponibilidad. Intente de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTable = (table) => {
    setSelectedTable(table);
    setStep(3); // Pasar al paso final para los datos del cliente
  };

  const handleFinalizeReservation = async (e) => {
    e.preventDefault();
    const reservationData = {
      customer_name: name,
      customer_email: email,
      reservation_date: dayjs(date).format('YYYY-MM-DD'),
      reservation_time: dayjs(time).format('HH:mm'),
      number_of_guests: parseInt(guests),
      table_id: selectedTable.id,
    };

    try {
        await api.post('/api/reservations', reservationData);
        alert('¡Reserva realizada con éxito!');
        // Resetear todo el formulario
        setDate(null); setTime(null); setGuests(''); setAvailableTables([]); setSelectedTable(null); setName(''); setEmail(''); setStep(1);
    } catch (err) {
        alert('Hubo un error al finalizar la reserva.');
    }
  };

  return (
    <Box>
      <Typography variant="h3" component="h1" gutterBottom textAlign="center">
        Haz tu Reserva
      </Typography>

      {/* --- PASO 1: BUSCAR DISPONIBILIDAD --- */}
      <Paper sx={{ p: 4, mb: 4 }}>
        <Typography variant="h6" gutterBottom>1. Elige Fecha, Hora y Comensales</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}><DatePicker label="Fecha" sx={{ width: '100%' }} value={date} onChange={setDate} disablePast /></Grid>
          <Grid item xs={12} sm={4}><TimePicker label="Hora" sx={{ width: '100%' }} value={time} onChange={setTime} /></Grid>
          <Grid item xs={12} sm={4}><TextField fullWidth type="number" label="Nº de Comensales" value={guests} onChange={(e) => setGuests(e.target.value)} inputProps={{ min: 1 }} /></Grid>
          <Grid item xs={12}>
            <Button variant="contained" onClick={handleCheckAvailability} disabled={!date || !time || !guests || loading} fullWidth>
              {loading ? <CircularProgress size={24} /> : 'Buscar Disponibilidad'}
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* --- PASO 2: SELECCIONAR MESA --- */}
      {step >= 2 && availableTables.length > 0 && (
        <Paper sx={{ p: 4, mb: 4 }}>
          <Typography variant="h6" gutterBottom>2. Selecciona una Mesa Disponible</Typography>
          <Grid container spacing={2}>
            {availableTables.map(table => (
              <Grid item key={table.id} xs={6} sm={4} md={3}>
                <Button variant="outlined" sx={{ width: '100%', height: '100px', flexDirection: 'column' }} onClick={() => handleSelectTable(table)}>
                  <TableRestaurantIcon />
                  <Typography>{table.name}</Typography>
                  <Typography variant="caption">{table.capacity} personas</Typography>
                </Button>
              </Grid>
            ))}
          </Grid>
        </Paper>
      )}
      {step >= 2 && availableTables.length === 0 && !loading && (
        <Alert severity="warning">No hay mesas disponibles para la fecha, hora y número de comensales seleccionados. Por favor, intenta con otro horario.</Alert>
      )}
      
      {/* --- PASO 3: DATOS DEL CLIENTE Y CONFIRMAR --- */}
      {step === 3 && selectedTable && (
        <Paper sx={{ p: 4 }}>
          <Typography variant="h6" gutterBottom>3. Confirma tus Datos para la {selectedTable.name}</Typography>
          <Box component="form" onSubmit={handleFinalizeReservation}>
            <Grid container spacing={2}>
                <Grid item xs={12} sm={6}><TextField fullWidth required label="Nombre Completo" value={name} onChange={(e) => setName(e.target.value)} /></Grid>
                <Grid item xs={12} sm={6}><TextField fullWidth required type="email" label="Correo Electrónico" value={email} onChange={(e) => setEmail(e.target.value)} /></Grid>
                <Grid item xs={12}>
                    <Button type="submit" variant="contained" color="secondary" size="large" fullWidth>
                        Confirmar Reserva
                    </Button>
                </Grid>
            </Grid>
          </Box>
        </Paper>
      )}
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
    </Box>
  );
}
export default ReservationPage;