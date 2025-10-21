// src/pages/MenuManager.jsx
import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import Menu from '../components/Menu';
import AddItemForm from '../components/AddItemForm';
import { 
  Typography, Grid, Box, CircularProgress, Fab, Dialog,
  Snackbar, Alert 
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

function MenuManager() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState(null); // Si estamos editando, aquí guardamos el ítem
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/menu');
      setMenuItems(response.data);
    } catch (error) {
      console.error("Error al obtener el menú:", error);
      setSnackbar({ open: true, message: 'Error al cargar el menú.', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (item = null) => {
    setCurrentItem(item); // Si es null, es para crear. Si tiene un item, es para editar.
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentItem(null);
  };

  const handleItemSaved = (item) => {
    if (currentItem) { // Si estábamos editando
      setMenuItems(menuItems.map(i => (i.id === item.id ? item : i)));
      setSnackbar({ open: true, message: 'Platillo actualizado con éxito!', severity: 'success' });
    } else { // Si estábamos creando
      setMenuItems([...menuItems, item]);
      setSnackbar({ open: true, message: 'Platillo añadido con éxito!', severity: 'success' });
    }
    handleCloseModal();
    fetchMenuItems(); // Recargamos para asegurar consistencia
  };

  const handleItemDelete = async (itemId) => {
    if (window.confirm('¿Estás seguro?')) {
      try {
        await api.delete(`/api/menu/${itemId}`);
        setMenuItems(menuItems.filter(item => item.id !== itemId));
        setSnackbar({ open: true, message: 'Platillo eliminado.', severity: 'info' });
      } catch (error) {
        console.error('Error al eliminar:', error);
        setSnackbar({ open: true, message: 'Error al eliminar el platillo.', severity: 'error' });
      }
    }
  };
  
  const handleToggleAvailability = async (item) => {
    const newAvailability = !item.is_available;
    try {
        await api.patch(`/api/menu/${item.id}/availability`, { is_available: newAvailability });
        setMenuItems(menuItems.map(i => i.id === item.id ? { ...i, is_available: newAvailability } : i));
        setSnackbar({ open: true, message: `Platillo marcado como ${newAvailability ? 'disponible' : 'agotado'}.`, severity: 'success' });
    } catch (error) {
        console.error('Error al cambiar disponibilidad:', error);
        setSnackbar({ open: true, message: 'Error al cambiar la disponibilidad.', severity: 'error' });
    }
  };

  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Gestor de Menú</Typography>
      <Menu
        items={menuItems}
        onDelete={handleItemDelete}
        onEdit={handleOpenModal} // El botón 'Editar' ahora abre el modal
        onToggleAvailability={handleToggleAvailability}
        isAdminView={true}
      />
      {/* Botón Flotante para añadir un nuevo platillo */}
      <Fab color="secondary" aria-label="add" sx={{ position: 'fixed', bottom: 32, right: 32 }} onClick={() => handleOpenModal()}>
        <AddIcon />
      </Fab>

      {/* Modal que contiene el formulario para crear o editar */}
      <Dialog open={isModalOpen} onClose={handleCloseModal} fullWidth maxWidth="sm">
        {/* Pasamos el item actual y la función de guardado al formulario */}
        <AddItemForm 
            itemToEdit={currentItem} 
            onItemSaved={handleItemSaved} 
            onCancel={handleCloseModal}
        />
      </Dialog>

      {/* Snackbar para notificaciones */}
      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({...snackbar, open: false})}>
        <Alert onClose={() => setSnackbar({...snackbar, open: false})} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
export default MenuManager;