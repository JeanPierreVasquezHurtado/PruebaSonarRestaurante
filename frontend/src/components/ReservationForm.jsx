// frontend/src/components/ReservationForm.jsx
import React, { useState } from 'react';
import api from '../api/axiosConfig';
import dayjs from 'dayjs'; // Importamos dayjs para manejar las fechas

// Importaciones de MUI Core
import { Button, TextField, Grid, Box, Paper, InputAdornment } from '@mui/material';

// Importaciones de MUI X Date Pickers
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';

// Iconos
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import PhoneIcon from '@mui/icons-material/Phone';
import GroupIcon from '@mui/icons-material/Group';

function ReservationForm({ onReservationAdded }) {
  // Estados para cada campo. Usamos null para los selectores de fecha/hora.
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [guests, setGuests] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      customer_name: name,
      customer_email: email,
      customer_phone: phone,
      reservation_date: dayjs(date).format('YYYY-MM-DD'), // Formateamos la fecha para el backend
      reservation_time: dayjs(time).format('HH:mm'), // Formateamos la hora para el backend
      number_of_guests: parseInt(guests),
    };
    
    try {
      const response = await api.post('/api/reservations', formData);
      if (onReservationAdded) {
        // Le pasamos el objeto completo de la nueva reserva al padre (si aplica)
        onReservationAdded({ ...formData, id: response.data.id, status: 'pending' });
      }
      alert('¡Reserva realizada con éxito!');
      // Limpiar formulario
      setName(''); setEmail(''); setPhone(''); setDate(null); setTime(null); setGuests('');
    } catch (error) {
      console.error("Error al crear la reserva:", error);
      alert('Hubo un error al procesar tu reserva.');
    }
  };

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 }, borderRadius: 2 }}>
      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField fullWidth required label="Nombre Completo" value={name} onChange={(e) => setName(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><PersonOutlineIcon /></InputAdornment> }} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth required type="email" label="Correo Electrónico" value={email} onChange={(e) => setEmail(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><MailOutlineIcon /></InputAdornment> }} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Teléfono (Opcional)" value={phone} onChange={(e) => setPhone(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><PhoneIcon /></InputAdornment> }} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <DatePicker label="Fecha de la Reserva" sx={{ width: '100%' }} value={date} onChange={(newValue) => setDate(newValue)} disablePast />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TimePicker label="Hora de la Reserva" sx={{ width: '100%' }} value={time} onChange={(newValue) => setTime(newValue)} />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth required type="number" label="Número de Comensales" value={guests} onChange={(e) => setGuests(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><GroupIcon /></InputAdornment>, inputProps: { min: 1 } }} />
          </Grid>
          <Grid item xs={12}>
            <Button type="submit" variant="contained" color="secondary" size="large" fullWidth>
              Reservar Mesa
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}

export default ReservationForm;