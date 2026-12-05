/*
 * ARCHIVO DE CONEXION A LA BASE DE DATOS 
 * Que hace? Establece el puente de comunicacion entre Node.js y MySQL (XAMPP)
 * usando las credenciales guardadas en el archivo .env.
 */

// Importa mysql2 en su version con promesas (permite usar async y await)
const mysql = require("mysql2/promise");

// Crea un "pool" (grupo de conexiones listas) para consultar la base de datos rapidamente
const pool = mysql.createPool({
    host: process.env.DB_HOST,         // Direccion del servidor MySQL (localhost)
    user: process.env.DB_USER,         // Usuario de XAMPP (root)
    password: process.env.DB_PASSWORD, // Contrasena de XAMPP (vacia por defecto)
    database: process.env.DB_NAME      // Nombre de nuestra base de datos (tienda_login)
});

// Exporta la conexion para que los Modelos puedan hacer consultas SQL
module.exports = pool;