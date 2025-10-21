// frontend/src/pages/OrderDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { 
  Box, Typography, Paper, CircularProgress, Button, Grid,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Select, MenuItem, FormControl, InputLabel, TextField, IconButton, Tooltip // <-- ¡AÑADIDO AQUÍ!
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

function OrderDetailPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuList, setMenuList] = useState([]);
  const [selectedMenuItem, setSelectedMenuItem] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchOrderDetails();
    fetchMenuList();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      const response = await api.get(`/api/orders/${orderId}`);
      setOrder(response.data);
    } catch (error) {
      console.error("Error al obtener detalles de la orden:", error);
    } finally {
      setLoading(false);
    }
  };
  
  const fetchMenuList = async () => {
      try {
          const response = await api.get('/api/menu');
          setMenuList(response.data);
      } catch (error) {
          console.error("Error al obtener el menú:", error);
      }
  };

  const handleAddItem = async () => {
    if (!selectedMenuItem) return;
    try {
      await api.post(`/api/orders/${orderId}/items`, { menu_item_id: selectedMenuItem, quantity });
      fetchOrderDetails();
      setSelectedMenuItem('');
      setQuantity(1);
    } catch (error) {
      console.error("Error al añadir platillo:", error);
    }
  };
  
  const handleRemoveItem = async (itemId) => {
    if (window.confirm('¿Quitar este platillo de la orden?')) {
        try {
            await api.delete(`/api/orders/${orderId}/items/${itemId}`);
            fetchOrderDetails();
        } catch (error) {
            console.error("Error al quitar platillo:", error);
            alert("No se pudo quitar el platillo.");
        }
    }
  };

  const handleCloseOrder = async () => {
    if (window.confirm('¿Estás seguro de que quieres finalizar y cobrar esta orden?')) {
      try {
        await api.patch(`/api/orders/${orderId}/close`);
        alert('Orden finalizada con éxito.');
        window.location.href = '/admin'; 
      } catch (error) {
        console.error("Error al cerrar la orden:", error);

        const errorMessage = error.response?.data?.message || error.message;
        alert(`Ocurrió un error: ${errorMessage}`);
      }
    }
  };

  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  }
  if (!order) {
    return <Typography>Orden no encontrada.</Typography>;
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>Detalle de Orden #{order.id} - {order.table_name}</Typography>
      
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6">Añadir Platillo a la Orden</Typography>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Platillo</InputLabel>
              <Select value={selectedMenuItem} label="Platillo" onChange={(e) => setSelectedMenuItem(e.target.value)}>
                {menuList.map(item => (
                  <MenuItem key={item.id} value={item.id}>{item.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6} sm={3}>
            <TextField type="number" label="Cantidad" value={quantity} onChange={(e) => setQuantity(e.target.value)} inputProps={{ min: 1 }} fullWidth/>
          </Grid>
          <Grid item xs={6} sm={3} sx={{ alignSelf: 'stretch' }}>
            <Button variant="contained" onClick={handleAddItem} fullWidth sx={{ height: '100%' }}>Añadir</Button>
          </Grid>
        </Grid>
      </Paper>
      
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Platillo</TableCell>
              <TableCell align="center">Cantidad</TableCell>
              <TableCell align="right">Precio Unitario</TableCell>
              <TableCell align="right">Subtotal</TableCell>
              <TableCell align="center">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {order.items.map(item => (
              <TableRow key={item.id}>
                <TableCell>{item.item_name}</TableCell>
                <TableCell align="center">{item.quantity}</TableCell>
                <TableCell align="right">S/ {parseFloat(item.price_at_time).toFixed(2)}</TableCell>
                <TableCell align="right">S/ {(item.quantity * item.price_at_time).toFixed(2)}</TableCell>
                <TableCell align="center">
                    <Tooltip title="Quitar de la Orden">
                        <IconButton color="error" size="small" onClick={() => handleRemoveItem(item.id)}>
                            <DeleteIcon fontSize="inherit" />
                        </IconButton>
                    </Tooltip>
                </TableCell>
              </TableRow>
            ))}
            <TableRow sx={{ '& td, & th': { border: 0 } }}>
              <TableCell colSpan={3} />
              <TableCell align="right"><Typography variant="h6">Total</Typography></TableCell>
              <TableCell align="right"><Typography variant="h6">S/ {parseFloat(order.total_amount).toFixed(2)}</Typography></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      
      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="contained" color="success" size="large" onClick={handleCloseOrder}>
          Finalizar y Cobrar Orden
        </Button>
      </Box>
    </Box>
  );
}

export default OrderDetailPage;