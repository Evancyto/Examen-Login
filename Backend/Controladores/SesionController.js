/*
 * CONTROLADOR DE SESION (Backend/Controladores/SesionController.js)
 * Que hace? Recibe los datos del login, llama a las dos consultas del Modelo Usuario
 * (primero correo, luego contrasena) y crea o destruye la sesion y la cookie.
 */

const Usuario = require("../Modelos/Usuario");

async function login(req, res) {
    try {
        const { correo, password } = req.body;

        if (!correo || !password) {
            return res.status(400).json({ mensaje: "Completa todos los campos" });
        }

        // PASO 1: Consulta en MySQL si el correo existe
        const usuarioExiste = await Usuario.buscarPorCorreo(correo);
        if (!usuarioExiste) {
            return res.status(401).json({ mensaje: "El correo o usuario no existe" });
        }

        // PASO 2: Consulta en MySQL si el correo y la contrasena coinciden
        const usuarioValido = await Usuario.validarCredenciales(correo, password);
        if (!usuarioValido) {
            return res.status(401).json({ mensaje: "Contrasena incorrecta" });
        }

        // PASO 3: Guarda al usuario en la sesion (esto crea la cookie de 30 min)
        req.session.usuario = {
            id: usuarioValido.id,
            nombre: usuarioValido.nombre,
            correo: usuarioValido.correo
        };

        res.json({
            mensaje: "Inicio de sesion exitoso. Redirigiendo...",
            usuario: req.session.usuario
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error interno del servidor" });
    }
}

function logout(req, res) {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({ mensaje: "No se pudo cerrar la sesion" });
        }

        res.clearCookie("sesion.sid", {
            path: "/",
            sameSite: "lax",
            secure: false
        });

        res.json({ mensaje: "Sesion cerrada correctamente" });
    });
}

module.exports = { login, logout };