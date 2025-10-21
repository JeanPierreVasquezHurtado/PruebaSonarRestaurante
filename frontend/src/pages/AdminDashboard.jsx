// src/pages/AdminDashboard.jsx
import React, { useState } from 'react'; // <-- Añade useState
import { useNavigate } from 'react-router-dom';
import { Box, Drawer, AppBar, Toolbar, List, Typography, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import BookOnlineIcon from '@mui/icons-material/BookOnline';
import LogoutIcon from '@mui/icons-material/Logout';
import TableRestaurantIcon from '@mui/icons-material/TableRestaurant';

import AssessmentIcon from '@mui/icons-material/Assessment'; // Ícono para reportes
import ReportsManager from './ReportsManager';

import DeckIcon from '@mui/icons-material/Deck'; // Un ícono que parece un salón
import FloorPlanManager from './FloorPlanManager';

// 1. Importa los nuevos componentes de gestión
import MenuManager from './MenuManager';
import ReservationManager from './ReservationManager';
import TableManager from './TableManager';
 // Descomenta cuando lo crees

const drawerWidth = 240;

function AdminDashboard() {
  const navigate = useNavigate();
  // 2. Estado para saber qué componente mostrar
  const [selectedView, setSelectedView] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  // 3. Define qué vista renderizar para cada botón
  const menuItems = [
    { text: 'Vista de Salón', icon: <DeckIcon />, view: <FloorPlanManager /> },
    { text: 'Gestor de Menú', icon: <RestaurantMenuIcon />, view: <MenuManager /> },
    { text: 'Gestor de Reservas', icon: <BookOnlineIcon />, view: <ReservationManager /> },
    { text: 'Gestor de Mesas', icon: <TableRestaurantIcon />, view: <TableManager /> },
    { text: 'Reportes', icon: <AssessmentIcon />, view: <ReportsManager /> },
  ];

  const WelcomeMessage = () => (
    <>
      <Typography variant="h4" gutterBottom>Bienvenido, Administrador</Typography>
      <Typography paragraph>
        Selecciona una opción del menú de la izquierda para comenzar a gestionar el restaurante.
      </Typography>
    </>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Panel de Administración - La Buena Sazón
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer variant="permanent" sx={{ width: drawerWidth, flexShrink: 0, [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' } }}>
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding>
                {/* 4. El onClick ahora actualiza el estado */}
                <ListItemButton onClick={() => setSelectedView(item.view)}>
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem key="Logout" disablePadding>
              <ListItemButton onClick={handleLogout}>
                <ListItemIcon><LogoutIcon /></ListItemIcon>
                <ListItemText primary="Cerrar Sesión" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: 'background.default', minHeight: '100vh' }}>
        <Toolbar />
        {/* 5. Muestra la vista seleccionada, o el mensaje de bienvenida si no hay ninguna */}
        {selectedView || <WelcomeMessage />}
      </Box>
    </Box>
  );
}

export default AdminDashboard;