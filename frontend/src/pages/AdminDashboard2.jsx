import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import dayjs from 'dayjs';
import { Box, Typography, Paper, Grid, CircularProgress, Stack, Divider, useTheme } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

// Importamos la librería de gráficos
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Importamos íconos para las tarjetas
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

// Componente reutilizable para las tarjetas de estadísticas (mejorado)
const StatCard = ({ title, value, icon, color }) => (
    <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', height: '100%' }}>
        <Box sx={{ mr: 2, color: color }}>
            {icon}
        </Box>
        <Box>
            <Typography variant="h4" fontWeight="bold">{value}</Typography>
            <Typography variant="subtitle1" color="text.secondary">{title}</Typography>
        </Box>
    </Paper>
);


function ReportsManager() {
  const [startDate, setStartDate] = useState(dayjs().startOf('month'));
  const [endDate, setEndDate] = useState(dayjs());
  const [summary, setSummary] = useState(null);
  const [topItems, setTopItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme(); // Para acceder a los colores de nuestro tema

  useEffect(() => {
    fetchReports();
  }, [startDate, endDate]);

  const fetchReports = async () => {
    if (!startDate || !endDate) return;
    setLoading(true);
    try {
      const formattedStart = startDate.format('YYYY-MM-DD');
      const formattedEnd = endDate.format('YYYY-MM-DD');

      const summaryRes = await api.get(`/api/reports/sales-summary?startDate=${formattedStart}&endDate=${formattedEnd}`);
      setSummary(summaryRes.data);

      const topItemsRes = await api.get(`/api/reports/top-items?startDate=${formattedStart}&endDate=${formattedEnd}`);
      setTopItems(topItemsRes.data);

    } catch (error) {
      console.error("Error al cargar los reportes:", error);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Reporte de Ventas</Typography>
      
      {/* Selector de Rango de Fechas (con Stack para mejor espaciado) */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Typography variant="subtitle1">Mostrar reportes desde:</Typography>
          <DatePicker label="Fecha de Inicio" value={startDate} onChange={setStartDate} />
          <Typography variant="subtitle1">hasta:</Typography>
          <DatePicker label="Fecha de Fin" value={endDate} onChange={setEndDate} />
        </Stack>
      </Paper>
      
      {loading ? <CircularProgress /> : (
        <Grid container spacing={3}>
          {/* Tarjetas de Resumen (Mejoradas) */}
          <Grid item xs={12} sm={4}>
              <StatCard 
                title="Ventas Totales" 
                value={`S/ ${parseFloat(summary?.totalSales || 0).toFixed(2)}`}
                color="primary.main"
                icon={<MonetizationOnIcon sx={{ fontSize: 40 }}/>}
              />
          </Grid>
          <Grid item xs={12} sm={4}>
              <StatCard 
                title="Nº de Órdenes" 
                value={summary?.numberOfOrders || 0}
                color="secondary.main"
                icon={<ReceiptLongIcon sx={{ fontSize: 40 }}/>}
              />
          </Grid>
          <Grid item xs={12} sm={4}>
              <StatCard 
                title="Ticket Promedio" 
                value={`S/ ${parseFloat(summary?.averageTicket || 0).toFixed(2)}`}
                color="success.main"
                icon={<TrendingUpIcon sx={{ fontSize: 40 }}/>}
              />
          </Grid>
          
          {/* Gráfico de Platillos más Vendidos */}
          <Grid item xs={12}>
            <Divider sx={{ my: 3 }}>
                <Typography variant="h6">Rendimiento de Platillos</Typography>
            </Divider>
            <Paper sx={{ p: 3, height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={topItems}
                  layout="vertical" // Gráfico de barras horizontal, mejor para nombres largos
                  margin={{ top: 5, right: 30, left: 50, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={150} />
                  <Tooltip formatter={(value) => `${value} unidades`} />
                  <Legend />
                  <Bar dataKey="totalQuantitySold" name="Cantidad Vendida" fill={theme.palette.primary.main} />
                </BarChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}

export default ReportsManager;