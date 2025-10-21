// frontend/src/components/AddItemForm.jsx
import React, { useState } from 'react';
import api from '../api/axiosConfig'; 
import { Button, TextField, Box, Typography, Paper } from '@mui/material';

function AddItemForm({ onItemAdded }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageFile, setImageFile] = useState(null); // <-- Nuevo estado para el archivo de imagen
  const categoryId = 1; // Simplificamos por ahora

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    // Crear un objeto FormData para enviar archivos y otros datos
    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', parseFloat(price));
    formData.append('category_id', categoryId);
    if (imageFile) {
      formData.append('image', imageFile); // 'image' debe coincidir con upload.single('image') del backend
    }

    try {
      // Usar api.post con FormData. Axios automáticamente configura el Content-Type.
      const response = await api.post('/api/menu', formData);
      onItemAdded(response.data); 

      // Limpiamos el formulario
      setName('');
      setDescription('');
      setPrice('');
      setImageFile(null); // Limpiar el archivo seleccionado
    } catch (error) {
      console.error('Error al añadir el platillo:', error);
      // Aquí podrías mostrar una notificación de error al usuario (usaremos Snackbar más adelante)
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
      <Box component="form" onSubmit={handleSubmit}>
        <Typography variant="h6" gutterBottom>
          Añadir Nuevo Platillo
        </Typography>
        <TextField
          label="Nombre del Platillo"
          variant="outlined"
          fullWidth
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          sx={{ mb: 2 }}
        />
        <TextField
          label="Descripción"
          variant="outlined"
          fullWidth
          required
          multiline
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          sx={{ mb: 2 }}
        />
        <TextField
          label="Precio (S/)"
          variant="outlined"
          type="number"
          fullWidth
          required
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          sx={{ mb: 2 }}
        />
        {/* Campo para seleccionar archivo de imagen */}
        <Button
          variant="contained"
          component="label"
          fullWidth
          sx={{ mb: 2 }}
        >
          {imageFile ? imageFile.name : "Seleccionar Imagen"}
          <input
            type="file"
            hidden
            onChange={(e) => setImageFile(e.target.files[0])}
          />
        </Button>
        {imageFile && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Archivo seleccionado: {imageFile.name}
          </Typography>
        )}
        <Button 
          type="submit" 
          variant="contained" 
          color="primary" 
          fullWidth
        >
          Añadir Platillo
        </Button>
      </Box>
    </Paper>
  );
}

export default AddItemForm;