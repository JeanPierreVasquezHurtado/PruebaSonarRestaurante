// backend/controllers/orderController.js
const db = require('../config/database');

// @desc    Obtener los detalles de una orden específica, incluyendo sus platillos
// @route   GET /api/orders/:id
exports.getOrderById = async (req, res) => {
    const { id } = req.params;
    try {
        // Obtenemos la información general de la orden
        const [orders] = await db.query('SELECT o.*, t.name as table_name FROM orders o JOIN tables t ON o.table_id = t.id WHERE o.id = ?', [id]);
        if (orders.length === 0) {
            return res.status(404).json({ message: 'Orden no encontrada.' });
        }

        // Obtenemos los platillos (items) de esa orden
        const [items] = await db.query('SELECT oi.*, mi.name as item_name FROM order_items oi JOIN menu_items mi ON oi.menu_item_id = mi.id WHERE oi.order_id = ?', [id]);

        const orderDetails = {
            ...orders[0],
            items: items
        };

        res.status(200).json(orderDetails);
    } catch (error) {
        console.error('Error al obtener la orden:', error);
        res.status(500).json({ message: 'Error en el servidor.' });
    }
};

// @desc    Añadir un platillo a una orden activa
// @route   POST /api/orders/:id/items
exports.addItemToOrder = async (req, res) => {
    const { id } = req.params; // ID de la orden
    const { menu_item_id, quantity } = req.body;

    try {
        // 1. Obtener el precio actual del platillo desde la tabla de menú
        const [menuItems] = await db.query('SELECT price FROM menu_items WHERE id = ?', [menu_item_id]);
        if (menuItems.length === 0) {
            return res.status(404).json({ message: 'Platillo no encontrado.' });
        }
        const price_at_time = menuItems[0].price;

        // 2. Insertar el nuevo item en la orden
        await db.query('INSERT INTO order_items (order_id, menu_item_id, quantity, price_at_time) VALUES (?, ?, ?, ?)', [id, menu_item_id, quantity, price_at_time]);

        // 3. Actualizar el monto total de la orden
        const newTotal = parseFloat(price_at_time) * parseInt(quantity);
        await db.query('UPDATE orders SET total_amount = total_amount + ? WHERE id = ?', [newTotal, id]);

        res.status(201).json({ message: 'Platillo añadido a la orden.' });
    } catch (error) {
        console.error('Error al añadir platillo:', error);
        res.status(500).json({ message: 'Error en el servidor.' });
    }
};


// @desc    Finalizar y cerrar una orden
// @route   PATCH /api/orders/:id/close
exports.closeOrder = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('UPDATE orders SET status = "paid", closed_at = NOW() WHERE id = ?', [id]);
        
        // Esta línea solo se ejecutará después de que la base de datos responda.
        res.status(200).json({ message: 'Orden finalizada y cerrada con éxito.' });

    } catch (error) {
        console.error('Error al cerrar la orden:', error);
        res.status(500).json({ message: 'Error en el servidor.' });
    }
};

exports.removeItemFromOrder = async (req, res) => {
    const { orderId, itemId } = req.params;
    try {
        // 1. Obtener los detalles del item que vamos a borrar para saber cuánto restar del total
        const [items] = await db.query('SELECT * FROM order_items WHERE id = ? AND order_id = ?', [itemId, orderId]);
        if (items.length === 0) {
            return res.status(404).json({ message: 'Ítem no encontrado en la orden.' });
        }
        const itemToRemove = items[0];
        const amountToSubtract = parseFloat(itemToRemove.price_at_time) * parseInt(itemToRemove.quantity);

        // 2. Borrar el ítem de la tabla order_items
        await db.query('DELETE FROM order_items WHERE id = ?', [itemId]);

        // 3. Restar el monto del total de la orden
        await db.query('UPDATE orders SET total_amount = total_amount - ? WHERE id = ?', [amountToSubtract, orderId]);

        res.status(200).json({ message: 'Platillo quitado de la orden.' });
    } catch (error) {
        console.error('Error al quitar platillo:', error);
        res.status(500).json({ message: 'Error en el servidor.' });
    }
};