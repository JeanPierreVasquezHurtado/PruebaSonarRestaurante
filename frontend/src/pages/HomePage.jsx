// src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, Grid, Card, CardMedia, 
  CardContent, CardActions, Paper, Avatar, Container // <-- ¡AÑADIDO AQUÍ!
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import api from '../api/axiosConfig';

// Iconos para la sección de contacto
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

function HomePage() {
  const [featuredItems, setFeaturedItems] = useState([]);

  useEffect(() => {
    const fetchFeaturedItems = async () => {
      try {
        const response = await api.get('/api/menu?limit=3');
        setFeaturedItems(response.data);
      } catch (error) {
        console.error("Error al obtener platillos destacados:", error);
      }
    };
    fetchFeaturedItems();
  }, []);

  return (
    <Box>
      {/* --- SECCIÓN HÉROE --- */}
      <Box sx={{ position: 'relative', height: '70vh', backgroundImage: 'url(https://img.freepik.com/foto-gratis/superficie-madera-vistas-tienda-borrosa_23-2147701357.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', color: 'white', p: 4, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 2 }} />
        <Box sx={{ position: 'relative', maxWidth: '800px' }}>
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom 
            fontWeight="bold"
            sx={{
              color: 'white', // <-- Color blanco para mejor contraste
              textShadow: '2px 2px 4px rgba(0,0,0,0.7)' // <-- Sombra para hacerlo destacar
            }}
          >
            La Pasión Detrás de Cada Sabor
          </Typography>
          <Typography variant="h5" sx={{ mb: 3 }}>
            Una experiencia culinaria que combina tradición e innovación en el corazón de la ciudad.
          </Typography>
          <Button variant="contained" color="secondary" size="large" component={RouterLink} to="/reservar">
            Reservar una Mesa
          </Button>
        </Box>
      </Box>

      {/* --- PLATILLOS DESTACADOS --- */}
      <Box sx={{ my: 8 }}>
        <Typography variant="h4" component="h2" gutterBottom textAlign="center" fontWeight="600">
          Especialidades de la Casa
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }} justifyContent="center">
          {featuredItems.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component="img"
                  height="160"
                  image={item.image_url ? `${import.meta.env.VITE_API_BASE_URL}${item.image_url}` : 'https://via.placeholder.com/400x300.png?text=La+Buena+Sazon'}
                  alt={item.name}
                />
                <CardContent sx={{ flexGrow: 1, minHeight: 110 }}>
                  <Typography gutterBottom variant="h5" component="div">{item.name}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical' }}>
                    {item.description}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button size="small" color="secondary" component={RouterLink} to="/menu">
                    Ver en Menú
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* --- TESTIMONIOS (VERSIÓN MEJORADA) --- */}
      <Box sx={{ my: 8, py: 8, backgroundColor: 'primary.main', color: 'white' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" gutterBottom textAlign="center" fontWeight="600">
            Lo que Dicen Nuestros Clientes
          </Typography>
          <Grid container spacing={4} sx={{ mt: 2 }} justifyContent="center">
            <Grid item xs={12} md={5}>
              <Box sx={{ p: 3, textAlign: 'center', height: '100%' }}>
                <Avatar sx={{ bgcolor: 'secondary.main', mx: 'auto', mb: 2 }}>C</Avatar>
                <Typography variant="body1" sx={{ fontStyle: 'italic' }}>
                  "¡Una experiencia increíble! La comida fue espectacular y el servicio inmejorable. Volveremos pronto."
                </Typography>
                <Typography variant="subtitle2" sx={{ mt: 2, fontWeight: 'bold' }}>
                  - Carlos Mendoza
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box sx={{ p: 3, textAlign: 'center', height: '100%' }}>
                <Avatar sx={{ bgcolor: 'primary.light', mx: 'auto', mb: 2 }}>A</Avatar>
                <Typography variant="body1" sx={{ fontStyle: 'italic' }}>
                  "El Lomo Saltado es el mejor que he probado. Un ambiente muy acogedor para ir en familia."
                </Typography>
                <Typography variant="subtitle2" sx={{ mt: 2, fontWeight: 'bold' }}>
                  - Ana García
                </Typography>
              </Box>
            </Grid>
          </Grid>
          <Box sx={{ textAlign: 'center', mt: 6 }}>
              <Button variant="contained" color="secondary" size="large" component={RouterLink} to="/reservar">
                Vive la Experiencia Tú Mismo
              </Button>
          </Box>
        </Container>
      </Box>

      {/* --- UBICACIÓN Y HORARIOS (VERSIÓN MEJORADA) --- */}
      <Container sx={{ my: 8 }} maxWidth="lg">
        <Paper elevation={2} sx={{ p: { xs: 3, md: 5 }, borderRadius: 2, borderTop: 4, borderColor: 'secondary.main' }}>
          <Typography variant="h4" component="h2" gutterBottom textAlign="center" fontWeight="600" sx={{ mb: 4 }}>
            Visítanos
          </Typography>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <AccessTimeIcon color="primary" sx={{ mr: 2, fontSize: 30 }} />
                  <Box>
                    <Typography variant="h6">Horario de Atención</Typography>
                    <Typography color="text.secondary">Lunes a Sábado: 12:00 PM - 11:00 PM</Typography>
                    <Typography color="text.secondary">Domingo: 12:00 PM - 8:00 PM</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <LocationOnIcon color="primary" sx={{ mr: 2, fontSize: 30 }} />
                  <Box>
                    <Typography variant="h6">Dirección</Typography>
                    <Typography color="text.secondary">Av. Principal 123, Huánuco, Perú</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <PhoneIcon color="primary" sx={{ mr: 2, fontSize: 30 }} />
                  <Box>
                    <Typography variant="h6">Teléfono</Typography>
                    <Typography color="text.secondary">(+51) 987 654 321</Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ borderRadius: 2, overflow: 'hidden', boxShadow: '0px 4px 20px rgba(0,0,0,0.1)' }}>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62860.81226992524!2d-76.2755358986851!3d-9.930622878198084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91a7c3b9991b8b1b%3A0x8b3f2a33553257e!2sHu%C3%A1nuco!5e0!3m2!1ses-419!2spe!4v1678886455555" width="100%" height="300" style={{ border:0, borderRadius: '8px' }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"> </iframe>
              </Box>
            </Grid>

            {/* Columna 3: Imagen del Restaurante (4 de 12 columnas) */}
            <Grid item xs={12} md={4}>
              <Box 
                component="img"
                sx={{
                  height: '100px',
                  width: '300px',
                  objectFit: 'cover', // Asegura que la imagen cubra el espacio sin deformarse
                  borderRadius: 2,
                  boxShadow: '0px 4px 20px rgba(0,0,0,0.1)',
                  minHeight: 300,
                }}
                // Reemplaza esta URL con una imagen de la fachada de tu restaurante
                src="https://static.grupojoly.com/clip/67718b96-fd14-4756-b83b-b52b02bde368_16-9-aspect-ratio_1600w_0.webp"
                alt="Fachada del restaurante La Buena Sazón"
              />
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}

export default HomePage;