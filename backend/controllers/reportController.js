// backend/controllers/reportController.js
const db = require('../config/database');

// @desc    Obtener un resumen de ventas por rango de fechas
// @route   GET /api/reports/sales-summary?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
exports.getSalesSummary = async (req, res) => {
    const { startDate, endDate } = req.query;
    try {
        const [summary] = await db.query(
            `SELECT
                COUNT(id) as numberOfOrders,
                SUM(total_amount) as totalSales,
                AVG(total_amount) as averageTicket
             FROM orders 
             WHERE status = 'paid' AND DATE(closed_at) BETWEEN ? AND ?`,
            [startDate, endDate]
        );
        res.status(200).json(summary[0]);
    } catch (error) {
        console.error('Error al obtener resumen de ventas:', error);
        res.status(500).json({ message: 'Error en el servidor.' });
    }
};

// @desc    Obtener los platillos más vendidos por rango de fechas
// @route   GET /api/reports/top-items?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
exports.getTopSellingItems = async (req, res) => {
    const { startDate, endDate } = req.query;
    try {
        const [items] = await db.query(
            `SELECT 
                mi.name, 
                SUM(oi.quantity) as totalQuantitySold
             FROM order_items oi
             JOIN menu_items mi ON oi.menu_item_id = mi.id
             JOIN orders o ON oi.order_id = o.id
             WHERE o.status = 'paid' AND DATE(o.closed_at) BETWEEN ? AND ?
             GROUP BY mi.name
             ORDER BY totalQuantitySold DESC
             LIMIT 10`, // Limitamos a los 10 más vendidos
            [startDate, endDate]
        );
        res.status(200).json(items);
    } catch (error) {
        console.error('Error al obtener platillos más vendidos:', error);
        res.status(500).json({ message: 'Error en el servidor.' });
    }
};