import React from 'react';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import { Link as RouterLink, Outlet } from 'react-router-dom';

function PublicLayout() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Barra de Navegación Superior */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            La Buena Sazón
          </Typography>
          <Button color="inherit" component={RouterLink} to="/">Inicio</Button>
          <Button color="inherit" component={RouterLink} to="/menu">Menú</Button>
          <Button color="inherit" component={RouterLink} to="/reservar">Reservar</Button>
        </Toolbar>
      </AppBar>
      
      {/* Contenido Principal de la Página */}
      <Container component="main" sx={{ mt: 4, mb: 4 }}>
        {/* Outlet renderizará el componente de la página específica (Inicio, Menú, etc.) */}
        <Outlet /> 
      </Container>

      {/* Pie de Página */}
      <Box component="footer" sx={{ p: 3, mt: 'auto', backgroundColor: 'primary.main', color: 'white' }}>
        <Typography variant="body2" align="center">
          © 2025 La Buena Sazón. Todos los derechos reservados.
        </Typography>
      </Box>
    </Box>
  );
}

export default PublicLayout;