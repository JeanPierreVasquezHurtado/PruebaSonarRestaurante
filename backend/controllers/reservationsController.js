// backend/controllers/reservationsController.js
const db = require('../config/database');

// Crear una nueva reserva
exports.createReservation = async (req, res) => {
    try {
        const {
            customer_name,
            customer_email,
            customer_phone,
            reservation_date,
            reservation_time,
            number_of_guests,
            table_id // <-- AÑADIMOS ESTE CAMPO
        } = req.body;

        // Añadimos table_id a la validación
        if (!customer_name || !customer_email || !reservation_date || !reservation_time || !number_of_guests || !table_id) {
            return res.status(400).json({ message: 'Por favor, complete todos los campos obligatorios, incluyendo la selección de mesa.' });
        }

        const [result] = await db.query(
            // Añadimos table_id a la consulta INSERT
            'INSERT INTO reservations (customer_name, customer_email, customer_phone, reservation_date, reservation_time, number_of_guests, table_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [customer_name, customer_email, customer_phone, reservation_date, reservation_time, number_of_guests, table_id]
        );

        res.status(201).json({
            id: result.insertId,
            message: 'Reserva creada con éxito.'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al crear la reserva.' });
    }
};

// Obtener todas las reservas (para el admin)
exports.getAllReservations = async (req, res) => {
    try {
        // Usamos un LEFT JOIN para unir las reservas con la tabla de mesas
        const query = `
            SELECT 
                r.*, 
                t.name AS table_name 
            FROM reservations r
            LEFT JOIN tables t ON r.table_id = t.id
            ORDER BY r.reservation_date DESC, r.reservation_time DESC
        `;
        const [rows] = await db.query(query);
        res.status(200).json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener las reservas.' });
    }
};

// Actualizar el estado de una reserva
exports.updateReservationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // 'confirmed' o 'cancelled'

        // Validar que el estado sea uno de los permitidos
        if (!['confirmed', 'cancelled'].includes(status)) {
            return res.status(400).json({ message: 'Estado no válido.' });
        }

        await db.query('UPDATE reservations SET status = ? WHERE id = ?', [status, id]);
        res.status(200).json({ message: `Reserva actualizada a ${status}.` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al actualizar la reserva.' });
    }
};

exports.reservationCheckIn = async (req, res) => {
    const { id } = req.params;
    try {
        // 1. Obtener los datos de la reserva
        const [reservations] = await db.query('SELECT * FROM reservations WHERE id = ?', [id]);
        if (reservations.length === 0) {
            return res.status(404).json({ message: 'Reserva no encontrada.' });
        }
        const reservation = reservations[0];

        // 2. Crear una nueva orden activa para esa mesa
        await db.query('INSERT INTO orders (table_id, status) VALUES (?, "active")', [reservation.table_id]);

        // 3. (Opcional) Actualizar el estado de la reserva a "completada" o algo similar
        await db.query('UPDATE reservations SET status = "completed" WHERE id = ?', [id]);

        res.status(200).json({ message: 'Check-in realizado con éxito. La orden ha sido creada.' });
    } catch (error) {
        console.error('Error en el check-in:', error);
        res.status(500).json({ message: 'Error en el servidor al realizar el check-in.' });
    }
};