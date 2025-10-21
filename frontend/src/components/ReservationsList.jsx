// frontend/src/components/ReservationsList.jsx
import React, { useState } from 'react';
import { 
  Box, Typography, Paper, Chip, Tooltip, IconButton, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  ToggleButton, ToggleButtonGroup, Button // <-- ¡AÑADIDO AQUÍ!
} from '@mui/material';
import dayjs from 'dayjs';

import CheckIcon from '@mui/icons-material/Check';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';

const getStatusChipColor = (status) => {
  switch (status) {
    case 'completed': // Añadimos un nuevo estado para reservas que hicieron check-in
      return 'primary';
    case 'confirmed':
      return 'success';
    case 'pending':
      return 'warning';
    case 'cancelled':
      return 'error';
    default:
      return 'default';
  }
};

function ReservationsList({ reservations, onUpdateStatus, onCheckIn }) {
  const [statusFilter, setStatusFilter] = useState('all');

  const handleFilterChange = (event, newFilter) => {
    if (newFilter !== null) {
      setStatusFilter(newFilter);
    }
  };

  const filteredReservations = reservations.filter(res => {
    if (statusFilter === 'all') return true;
    return res.status === statusFilter;
  });

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">Reservas Recibidas</Typography>
        <ToggleButtonGroup
          value={statusFilter}
          exclusive
          onChange={handleFilterChange}
          aria-label="filtro de estado"
        >
          <ToggleButton value="all" aria-label="todas">Todas</ToggleButton>
          <ToggleButton value="pending" aria-label="pendientes">Pendientes</ToggleButton>
          <ToggleButton value="confirmed" aria-label="confirmadas">Confirmadas</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="tabla de reservas">
          <TableHead>
            <TableRow>
              <TableCell>Cliente</TableCell>
              <TableCell>Fecha y Hora</TableCell>
              <TableCell>Mesa Asignada</TableCell>
              <TableCell align="center">Comensales</TableCell>
              <TableCell align="center">Estado</TableCell>
              <TableCell align="center">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredReservations.map((res) => (
              <TableRow key={res.id}>
                <TableCell component="th" scope="row">
                  {res.customer_name}
                  <Typography variant="body2" color="text.secondary">{res.customer_email}</Typography>
                </TableCell>
                <TableCell>
                  {dayjs(res.reservation_date).format('DD/MM/YYYY')} a las {res.reservation_time}
                </TableCell>
                <TableCell>{res.table_name || 'No asignada'}</TableCell>
                <TableCell align="center">{res.number_of_guests}</TableCell>
                <TableCell align="center">
                  <Chip label={res.status} color={getStatusChipColor(res.status)} size="small" />
                </TableCell>
                <TableCell align="center">
                  {res.status === 'pending' && (
                    <Box>
                      <Tooltip title="Confirmar Reserva">
                        <IconButton color="success" onClick={() => onUpdateStatus(res.id, 'confirmed')}>
                          <CheckCircleOutlineIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Cancelar Reserva">
                        <IconButton color="error" onClick={() => onUpdateStatus(res.id, 'cancelled')}>
                          <CancelOutlinedIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  )}
                  {res.status === 'confirmed' && (
                    <Tooltip title="Realizar Check-in (Cliente llegó)">
                      <Button
                        variant="contained"
                        color="success"
                        size="small"
                        startIcon={<CheckIcon />}
                        onClick={() => onCheckIn(res.id)}
                      >
                        Check-in
                      </Button>
                    </Tooltip>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default ReservationsList;