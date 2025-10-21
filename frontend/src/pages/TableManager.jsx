// frontend/src/pages/TableManager.jsx
import React,  { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import {
  Box, Typography, Paper, Grid, TextField, Button,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  IconButton, Tooltip
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

function TableManager() {
  const [tables, setTables] = useState([]);
  const [tableName, setTableName] = useState('');
  const [capacity, setCapacity] = useState('');

  useEffect(() => {
    fetchTables();
  }, []);

  const fetchTables = async () => {
    try {
      const response = await api.get('/api/tables');
      setTables(response.data);
    } catch (error) {
      console.error("Error al obtener las mesas:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/api/tables', { name: tableName, capacity: parseInt(capacity) });
      setTables([...tables, response.data]); // Actualiza la lista en tiempo real
      setTableName(''); // Limpia el formulario
      setCapacity('');
    } catch (error) {
      console.error("Error al crear la mesa:", error);
      // Aquí podrías mostrar una notificación de error
    }
  };

  const handleDelete = async (tableId) => {
    if (window.confirm('¿Seguro que quieres eliminar esta mesa?')) {
        try {
            await api.delete(`/api/tables/${tableId}`);
            setTables(tables.filter(table => table.id !== tableId)); // Actualiza la lista en tiempo real
        } catch (error) {
            console.error("Error al eliminar la mesa:", error);
            alert(error.response?.data?.message || 'No se pudo eliminar la mesa.');
        }
    }
  };

  return (
    <Grid container spacing={3}>
      {/* Columna del Formulario */}
      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Añadir Nueva Mesa</Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Nombre de la Mesa (ej: Mesa 5)"
              fullWidth
              required
              value={tableName}
              onChange={(e) => setTableName(e.target.value)}
              sx={{ mb: 2 }}
            />
            <TextField
              label="Capacidad (Nº de personas)"
              type="number"
              fullWidth
              required
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              sx={{ mb: 2 }}
              inputProps={{ min: 1 }}
            />
            <Button type="submit" variant="contained" fullWidth>
              Guardar Mesa
            </Button>
          </Box>
        </Paper>
      </Grid>

      {/* Columna de la Tabla */}
      <Grid item xs={12} md={8}>
        <Typography variant="h6" gutterBottom>Mesas del Restaurante</Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nombre</TableCell>
                <TableCell align="right">Capacidad</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tables.map((table) => (
                <TableRow key={table.id}>
                  <TableCell>{table.name}</TableCell>
                  <TableCell align="right">{table.capacity} personas</TableCell>
                  <TableCell align="right">
                    <Tooltip title="Eliminar Mesa">
                      <IconButton color="error" onClick={() => handleDelete(table.id)}>
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  );
}

export default TableManager;