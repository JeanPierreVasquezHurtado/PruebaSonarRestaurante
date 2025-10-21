// frontend/src/components/Menu.jsx
import React from 'react';
import { 
  Card, CardMedia, CardContent, CardActions, Chip, Switch, 
  Typography, Box, Grid, IconButton, Tooltip 
} from '@mui/material';
// 1. Importamos los nuevos íconos para las acciones
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

// 2. Añadimos la nueva prop 'isAdminView'
function Menu({ items, onDelete, onEdit, onToggleAvailability, isAdminView = false }) {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  return (
    <Grid container spacing={3}>
      {items.map((item) => (
        <Grid item xs={12} sm={6} md={4} key={item.id}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardMedia
              component="img"
              height="194"
              image={item.image_url ? `${API_BASE_URL}${item.image_url}` : 'https://via.placeholder.com/400x300.png?text=La+Buena+Sazon'}
              alt={item.name}
            />
            <CardContent sx={{ flexGrow: 1, minHeight: 110 }}>
              <Typography gutterBottom variant="h5" component="div">
                {item.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical' }}>
                {item.description}
              </Typography>
            </CardContent>

            {/* 3. Renderizado Condicional: Estas acciones solo se muestran si isAdminView es true */}
            {isAdminView && (
              <CardActions sx={{ justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Tooltip title={item.is_available ? 'Marcar como Agotado' : 'Marcar como Disponible'}>
                    <Switch
                      checked={item.is_available}
                      onChange={() => onToggleAvailability(item)}
                      color="success"
                    />
                  </Tooltip>
                  <Chip 
                    label={item.is_available ? 'Disponible' : 'Agotado'}
                    color={item.is_available ? 'success' : 'error'}
                    size="small"
                  />
                </Box>
                <Box>
                  <Tooltip title="Editar Platillo">
                    <IconButton color="primary" onClick={() => onEdit(item)}>
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Eliminar Platillo">
                    <IconButton color="error" onClick={() => onDelete(item.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
              </CardActions>
            )}
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default Menu;