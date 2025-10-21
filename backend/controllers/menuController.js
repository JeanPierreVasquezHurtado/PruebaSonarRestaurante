const db = require('../config/database'); // Importamos nuestra conexión a la BD

// Obtener todos los platillos del menú
exports.getAllMenuItems = async (req, res) => {
    try {
        const limit = req.query.limit; // Captura el parámetro 'limit' de la URL
        let sqlQuery = 'SELECT * FROM menu_items';
        
        if (limit && !isNaN(parseInt(limit))) {
            sqlQuery += ` LIMIT ${parseInt(limit)}`; // Añade LIMIT a la consulta
        }
        
        const [rows] = await db.query(sqlQuery);
        res.status(200).json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener los platillos del menú' });
    }
};

// Obtener un platillo por su ID
exports.getMenuItemById = async (req, res) => {
    try {
        const { id } = req.params; // Obtenemos el ID de la URL
        const [rows] = await db.query('SELECT * FROM menu_items WHERE id = ?', [id]);

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Platillo no encontrado' });
        }
        res.status(200).json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener el platillo' });
    }
};

// Crear un nuevo platillo
exports.createMenuItem = async (req, res) => {
    const { name, description, price, category_id } = req.body;
    const image_path = req.file ? `/uploads/${req.file.filename}` : null; // <-- Obtener la ruta del archivo

    // Validaciones (puedes añadir más)
    if (!name || !description || !price || !category_id) {
        return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }

    try {
        const [result] = await db.query(
            'INSERT INTO menu_items (name, description, price, category_id, image_url) VALUES (?, ?, ?, ?, ?)',
            [name, description, price, category_id, image_path] // <-- Usar image_path
        );
        const newItem = { id: result.insertId, name, description, price, category_id, image_url: image_path };
        res.status(201).json(newItem);
    } catch (error) {
        console.error('Error al crear el platillo:', error);
        res.status(500).json({ message: 'Error en el servidor al crear platillo' });
    }
};

// Actualizar un platillo existente (UPDATE)
exports.updateMenuItem = async (req, res) => {
    const { id } = req.params;
    const { name, description, price, category_id } = req.body;
    // Si hay un nuevo archivo, usamos su ruta. Si no, mantenemos la existente de la BD.
    const image_path = req.file ? `/uploads/${req.file.filename}` : req.body.current_image_url; // <-- Obtener nueva ruta o usar actual

    // Validaciones
    if (!name || !description || !price || !category_id) {
        return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }

    try {
        // Asegúrate de que tu base de datos permita 'image_url' ser nulo si no se sube nada
        await db.query(
            'UPDATE menu_items SET name = ?, description = ?, price = ?, category_id = ?, image_url = ? WHERE id = ?',
            [name, description, price, category_id, image_path, id] // <-- Usar image_path
        );
        const updatedItem = { id, name, description, price, category_id, image_url: image_path };
        res.status(200).json(updatedItem);
    } catch (error) {
        console.error('Error al actualizar el platillo:', error);
        res.status(500).json({ message: 'Error en el servidor al actualizar platillo' });
    }
};

// Eliminar un platillo (DELETE)
exports.deleteMenuItem = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await db.query('DELETE FROM menu_items WHERE id = ?', [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Platillo no encontrado' });
        }

        res.status(200).json({ message: 'Platillo eliminado correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al eliminar el platillo' });
    }
};

// Al final de menuController.js
exports.updateMenuItemAvailability = async (req, res) => {
    const { id } = req.params;
    const { is_available } = req.body;

    try {
        await db.query('UPDATE menu_items SET is_available = ? WHERE id = ?', [is_available, id]);
        res.status(200).json({ message: 'Disponibilidad actualizada con éxito.' });
    } catch (error) {
        console.error('Error al actualizar disponibilidad:', error);
        res.status(500).json({ message: 'Error en el servidor.' });
    }
};