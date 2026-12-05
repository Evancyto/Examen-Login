/*
 * MODELO DE USUARIO (Backend/Modelos/Usuario.js)
 * Que hace? Ejecuta las consultas SQL en la tabla "usuarios" de MySQL:
 * primero verifica si el correo existe y luego valida correo + contrasena en la BD.
 */

const db = require("../Config/database");

// Consulta 1: Verifica si el correo existe en la base de datos
async function buscarPorCorreo(correo) {
    const [filas] = await db.query(
        "SELECT id, nombre, correo FROM usuarios WHERE correo = ?",
        [correo]
    );
    return filas[0];
}

// Consulta 2: Valida directamente en MySQL que el correo y la contrasena coincidan
async function validarCredenciales(correo, password) {
    const [filas] = await db.query(
        "SELECT id, nombre, correo FROM usuarios WHERE correo = ? AND password = ?",
        [correo, password]
    );
    return filas[0];
}

module.exports = { buscarPorCorreo, validarCredenciales };
    