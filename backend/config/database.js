const mysql = require('mysql2');

// Usamos las variables de entorno de nuestro archivo .env
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Usamos promesas para poder usar async/await, que es más moderno y legible
module.exports = pool.promise();