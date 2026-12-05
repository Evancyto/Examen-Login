/*
 * ARCHIVO PRINCIPAL DEL SERVIDOR (server.js)
 * ¿Qué hace? Es el corazón del Backend. Enciende el servidor con Express,
 * configura las cookies/sesiones, conecta las carpetas del Frontend y enlaza las rutas.
 */

// Carga las variables del archivo .env para poder usar process.env
require("dotenv").config();

// Importa Express (para crear el servidor y manejar rutas HTTP)
const express = require("express");
// Importa express-session (para crear sesiones y cookies de usuario)
const session = require("express-session");
// Importa crypto (módulo nativo de Node para generar claves aleatorias seguras)
const crypto = require("node:crypto");
// Importa path (para manejar rutas de carpetas sin errores entre Windows/Mac/Linux)
const path = require("path");
// Importa nuestro archivo de rutas donde están /login, /logout y /catalogo-datos
const rutas = require("./Backend/Rutas/Rutas");

// Crea la aplicación de Express
const app = express();

// Permite que el servidor entienda los datos en formato JSON que envía el Frontend con fetch()
app.use(express.json());

// Hace pública la carpeta "Frontend" para que el navegador pueda cargar CSS, JS e imágenes
app.use(express.static(path.join(__dirname, "Frontend")));

// Configura el sistema de sesiones y la cookie del navegador
app.use(session({
    name: "sesion.sid", // Nombre que tendrá la cookie en el navegador
    secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex"), // Firma secreta para que nadie falsifique la cookie
    resave: false, // Evita volver a guardar la sesión si no hubo cambios
    saveUninitialized: false, // No crea cookies vacías a visitantes que aún no inician sesión
    cookie: {
        httpOnly: true, // Seguridad: impide que scripts maliciosos lean la cookie desde JS
        secure: false, // Va en false porque trabajamos en localhost (HTTP); en internet real (HTTPS) va en true
        sameSite: "lax", // Protege contra ataques externos de falsificación de peticiones (CSRF)
        maxAge: 1000 * 60 * 30 // Tiempo de vida: 1000ms (1 seg) * 60 (1 min) * 30 = 30 minutos exactos
    }
}));

// Ruta principal: cuando alguien entra a http://localhost:3000, le envía la página de login
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "Frontend/Paginas/login.html"));
});

// Conecta todas las rutas definidas en Backend/Rutas/Rutas.js
app.use("/", rutas);

// Define el puerto (3000) y enciende el servidor para que empiece a escuchar peticiones
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`);
});