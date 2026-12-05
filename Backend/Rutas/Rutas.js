/*
 * ARCHIVO DE RUTAS 
 * Que hace? Es el "recepcionista" de la API. Define las direcciones URL y los metodos HTTP
 * (POST y GET) que existen en el sistema y los dirige al controlador correspondiente.
 */

const express = require("express");
const router = express.Router();

// Importa los controladores
const SesionController = require("../Controladores/SesionController");
const ProductoController = require("../Controladores/ProductoController");

// Ruta POST para recibir datos de inicio de sesion y validarlos
router.post("/login", SesionController.login);

// Ruta POST para cerrar sesion y destruir cookie
router.post("/logout", SesionController.logout);

// Ruta GET para consultar los datos del catalogo (solo si hay sesion)
router.get("/catalogo-datos", ProductoController.obtenerCatalogo);

// Exporta el enrutador hacia server.js
module.exports = router;