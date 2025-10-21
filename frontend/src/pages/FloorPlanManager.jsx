// frontend/src/pages/FloorPlanManager.jsx
import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { Box, Typography, Grid, Paper, CircularProgress, Tooltip } from '@mui/material';
import TableRestaurantIcon from '@mui/icons-material/TableRestaurant';
import { useNavigate } from 'react-router-dom';

const getStatusProps = (status) => {
  switch (status) {
    case 'occupied':
      return { color: 'error.main', description: 'Ocupada' };
    case 'reserved':
      return { color: 'warning.main', description: 'Reservada Próximamente' };
    case 'free':
    default:
      return { color: 'success.main', description: 'Libre' };
  }
};

function FloorPlanManager() {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTableStatuses();
    const interval = setInterval(fetchTableStatuses, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchTableStatuses = async () => {
    try {
      const response = await api.get('/api/tables/status');
      setTables(response.data);
    } catch (error) {
      console.error("Error al obtener estado de mesas:", error);
    } finally {
      setLoading(false);
    }
  };

  // ¡LÓGICA DE CLIC MEJORADA!
  const handleTableClick = (table) => {
    if (table.status === 'free') {
      console.log(`Iniciar nueva orden en ${table.name} (ID: ${table.id})`);
      // Futuro: navigate(`/admin/orders/new/${table.id}`);
    } else if (table.status === 'occupied') {
      // ¡AQUÍ ESTÁ LA NAVEGACIÓN!
      navigate(`/admin/orders/${table.orderId}`);
    } else if (table.status === 'reserved') {
      alert(`La mesa ${table.name} tiene una reserva próxima.`);
    }
  };

  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Vista de Salón en Tiempo Real</Typography>
      <Grid container spacing={3}>
        {tables.map((table) => {
          const statusProps = getStatusProps(table.status);
          return (
            <Grid item xs={6} sm={4} md={3} key={table.id}>
              <Tooltip title={statusProps.description} placement="top">
                {/* ¡CORREGIDO! La propiedad sx solo debe aparecer una vez */}
                <Paper 
                  onClick={() => handleTableClick(table)}
                  sx={{
                    p: 2,
                    textAlign: 'center',
                    borderTop: 5,
                    borderColor: statusProps.color,
                    cursor: 'pointer',
                    '&:hover': {
                      transform: 'scale(1.05)',
                      boxShadow: 6,
                    },
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                >
                  <TableRestaurantIcon sx={{ fontSize: 40, color: statusProps.color }} />
                  <Typography variant="h6">{table.name}</Typography>
                  <Typography variant="body2" color="text.secondary">{table.capacity} personas</Typography>
                </Paper>
              </Tooltip>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}

export default FloorPlanManager;