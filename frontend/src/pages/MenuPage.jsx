import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import Menu from '../components/Menu';
import { Typography, CircularProgress, Box } from '@mui/material';

function MenuPage() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const response = await api.get('/api/menu');
        setMenuItems(response.data);
      } catch (error) {
        console.error("Error al obtener el menú:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMenuItems();
  }, []);

  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  }

  return (
    <Box>
      <Typography variant="h3" component="h1" gutterBottom textAlign="center">
        Nuestro Menú
      </Typography>
      <Menu items={menuItems} />
    </Box>
  );
}

export default MenuPage;