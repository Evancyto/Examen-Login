/*
 * MODELO DE PRODUCTO 
 * Que hace? Se encarga exclusivamente de consultar la tabla "productos" en MySQL
 * para traer toda la lista del catalogo.
 */

// Importa la conexion a la base de datos
const db = require("../Config/database");

// Funcion asincrona que obtiene todos los registros de la tabla productos
async function listarTodos() {
    // Ejecuta el SELECT y guarda el arreglo de resultados en "filas"
    const [filas] = await db.query("SELECT * FROM productos");
    return filas;
}

// Exporta la funcion para usarla en ProductoController
module.exports = { listarTodos };