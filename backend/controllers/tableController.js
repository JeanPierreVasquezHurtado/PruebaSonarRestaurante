// backend/controllers/tableController.js
const db = require('../config/database');
const dayjs = require('dayjs');

// @desc    Obtener todas las mesas
// @route   GET /api/tables
exports.getAllTables = async (req, res) => {
  try {
    // ¡CORREGIDO! Esta función solo debe devolver las mesas.
    const [tables] = await db.query('SELECT * FROM tables ORDER BY name');
    res.status(200).json(tables);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las mesas.' });
  }
};

// @desc    Crear una nueva mesa
// @route   POST /api/tables
exports.createTable = async (req, res) => {
  const { name, capacity } = req.body;
  if (!name || !capacity) {
    return res.status(400).json({ message: 'El nombre y la capacidad son requeridos.' });
  }
  try {
    const [result] = await db.query('INSERT INTO tables (name, capacity) VALUES (?, ?)', [name, parseInt(capacity)]);
    res.status(201).json({ id: result.insertId, name, capacity: parseInt(capacity) });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear la mesa.' });
  }
};

// @desc    Actualizar una mesa
// @route   PUT /api/tables/:id
exports.updateTable = async (req, res) => {
    const { id } = req.params;
    const { name, capacity } = req.body;
    if (!name || !capacity) {
        return res.status(400).json({ message: 'El nombre y la capacidad son requeridos.' });
    }
    try {
        await db.query('UPDATE tables SET name = ?, capacity = ? WHERE id = ?', [name, parseInt(capacity), id]);
        res.status(200).json({ id, name, capacity: parseInt(capacity) });
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar la mesa.' });
    }
};

// @desc    Eliminar una mesa
// @route   DELETE /api/tables/:id
exports.deleteTable = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM tables WHERE id = ?', [id]);
        res.status(200).json({ message: 'Mesa eliminada correctamente.' });
    } catch (error) {
        // Manejar error si la mesa está en uso por una reserva (foreign key constraint)
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(400).json({ message: 'No se puede eliminar la mesa porque tiene reservas asociadas.' });
        }
        res.status(500).json({ message: 'Error al eliminar la mesa.' });
    }
};

exports.checkAvailability = async (req, res) => {
  const { date, time, guests } = req.query;
  if (!date || !time || !guests) {
    return res.status(400).json({ message: 'Fecha, hora y número de comensales son requeridos.' });
  }

  const reservationDuration = parseInt(process.env.RESERVATION_DURATION_MINUTES) || 120;
  const requestedStartTime = dayjs(`${date} ${time}`);
  const requestedEndTime = requestedStartTime.add(reservationDuration, 'minute');

  try {
    // 1. Obtener todas las mesas que tienen capacidad suficiente
    const [suitableTables] = await db.query('SELECT * FROM tables WHERE capacity >= ?', [parseInt(guests)]);

    // 2. Obtener TODAS las reservas para la fecha solicitada
    const [reservationsOnDate] = await db.query('SELECT * FROM reservations WHERE reservation_date = ? AND status != "cancelled"', [date]);

    // 3. El algoritmo para encontrar las mesas libres
    const availableTables = suitableTables.filter(table => {
      // Revisa si la mesa actual tiene alguna reserva que cause conflicto
      const hasConflict = reservationsOnDate.some(reservation => {
        if (reservation.table_id === table.id) {
          const existingStartTime = dayjs(`${dayjs(reservation.reservation_date).format('YYYY-MM-DD')} ${reservation.reservation_time}`);
          const existingEndTime = existingStartTime.add(reservationDuration, 'minute');

          // Lógica de solapamiento de tiempo:
          // Un conflicto existe si la nueva reserva empieza antes de que la vieja termine,
          // Y la nueva reserva termina después de que la vieja empiece.
          const isOverlapping = requestedStartTime.isBefore(existingEndTime) && requestedEndTime.isAfter(existingStartTime);
          
          return isOverlapping;
        }
        return false;
      });
      // Si no se encontró ningún conflicto para esta mesa, está disponible
      return !hasConflict;
    });

    res.status(200).json(availableTables);

  } catch (error) {
    console.error("Error al verificar disponibilidad:", error);
    res.status(500).json({ message: 'Error en el servidor.' });
  }
};

exports.getTableStatuses = async (req, res) => {
  const reservationProximityMinutes = 60;
  const now = dayjs();

  try {
    const [tables] = await db.query('SELECT * FROM tables');

    // ¡CORREGIDO! Consulta correcta para obtener ID de orden y mesa
    const [activeOrders] = await db.query('SELECT id, table_id FROM orders WHERE status = "active"');
    // ¡CORREGIDO! Mapeamos para fácil acceso: la clave es el table_id, el valor es el order_id
    const occupiedTableData = new Map(activeOrders.map(order => [order.table_id, order.id]));

    const proximityLimit = now.add(reservationProximityMinutes, 'minute').format('HH:mm:ss');
    const today = now.format('YYYY-MM-DD');
    const [upcomingReservations] = await db.query(
      'SELECT table_id FROM reservations WHERE status IN ("pending", "confirmed") AND reservation_date = ? AND reservation_time BETWEEN ? AND ?',
      [today, now.format('HH:mm:ss'), proximityLimit]
    );
    const reservedTableIds = new Set(upcomingReservations.map(res => res.table_id));

    const tablesWithStatus = tables.map(table => {
      let status = 'free';
      let orderId = null; // Variable para guardar el ID de la orden si está ocupada
      
      if (occupiedTableData.has(table.id)) {
        status = 'occupied';
        orderId = occupiedTableData.get(table.id); // Guardamos el ID de la orden
      } else if (reservedTableIds.has(table.id)) {
        status = 'reserved';
      }
      return { ...table, status, orderId }; // Devolvemos el orderId junto con el estado
    });

    res.status(200).json(tablesWithStatus);
  } catch (error) {
    console.error("Error al obtener el estado de las mesas:", error);
    res.status(500).json({ message: 'Error en el servidor.' });
  }
};