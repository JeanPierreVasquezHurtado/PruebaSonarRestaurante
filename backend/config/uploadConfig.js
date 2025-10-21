// backend/config/uploadConfig.js
const multer = require('multer');
const path = require('path');

// Configuración de almacenamiento para Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // cb(error, destino)
        cb(null, 'uploads/'); // Las imágenes se guardarán en la carpeta 'uploads/'
    },
    filename: (req, file, cb) => {
        // cb(error, nombre_archivo)
        // Genera un nombre de archivo único para evitar colisiones
        // ejemplo: plato-del-dia-123456789.jpg
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

// Filtro para aceptar solo ciertos tipos de archivos (imágenes)
const fileFilter = (req, file, cb) => {
    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (allowedMimeTypes.includes(file.mimetype)) {
        cb(null, true); // Aceptar el archivo
    } else {
        cb(new Error('Tipo de archivo no soportado. Solo se permiten imágenes JPEG, PNG o GIF.'), false); // Rechazar el archivo
    }
};

// Configuración final de Multer
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 1024 * 1024 * 5 // Límite de 5MB por archivo
    }
});

module.exports = upload;