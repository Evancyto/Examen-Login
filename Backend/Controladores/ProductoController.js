/*
 * CONTROLADOR DE PRODUCTOS 
 * Que hace? Protege el catalogo. Antes de entregar los productos, verifica si el usuario
 * tiene una sesion activa; si no la tiene, le niega el acceso.
 */

// Importa el Modelo de Producto
const Producto = require("../Modelos/Producto");

// Funcion que atiende la peticion GET /catalogo-datos
async function obtenerCatalogo(req, res) {
    try {
        // Candado de seguridad: revisa si existe una sesion activa para este usuario
        if (!req.session.usuario) {
            // Si no ha iniciado sesion, responde con error 401 y NO manda los productos
            return res.status(401).json({
                mensaje: "Acceso denegado: debes iniciar sesion para ver los productos"
            });
        }

        // Si si tiene sesion activa, pide la lista de productos al Modelo
        const productos = await Producto.listarTodos();

        // Envia al Frontend tanto los datos del usuario logueado como el arreglo de productos
        res.json({
            usuario: req.session.usuario,
            productos: productos
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error al cargar los productos" });
    }
}

module.exports = { obtenerCatalogo };