/*
 * LOGICA DEL CATALOGO EN EL NAVEGADOR
 * Que hace? Al entrar al catalogo, pide los productos al servidor (GET /catalogo-datos).
 * Si no hay sesion activa, bloquea la vista; si hay sesion, dibuja las tarjetas con imagenes.
 * Tambien controla el boton de "Cerrar Sesion".
 */

const mensajeBox = document.getElementById("mensaje-interfaz");
const infoUsuario = document.getElementById("info-usuario");
const contenedorProductos = document.getElementById("contenedor-productos");
const btnSalir = document.getElementById("btn-salir");

// Muestra avisos de error o exito en la pantalla
function mostrarMensaje(texto, tipo) {
    mensajeBox.textContent = texto;
    mensajeBox.className = `mensaje ${tipo}`;
}

// Funcion que consulta los productos al Backend
async function cargarCatalogo() {
    try {
        // Hace una solicitud GET (por defecto fetch usa GET)
        const respuesta = await fetch("/catalogo-datos");
        const datos = await respuesta.json();

        // Si el servidor responde 401 (no hay sesion), bloquea los productos y avisa en rojo
        if (!respuesta.ok) {
            infoUsuario.textContent = "Sesión no iniciada";
            mostrarMensaje(datos.mensaje, "error");
            contenedorProductos.innerHTML = `
                <p>No tienes permiso para ver los productos. <a href="/Paginas/login.html">Inicia sesion aqui</a>.</p>
            `;
            return;
        }

        // Si si tiene sesion activa, saluda al usuario por su nombre y correo
        infoUsuario.textContent = `Bienvenido, ${datos.usuario.nombre} (${datos.usuario.correo})`;
        contenedorProductos.innerHTML = "";

        // Recorre la lista de productos que vino de MySQL y crea una tarjeta HTML por cada uno
        datos.productos.forEach((prod) => {
            contenedorProductos.innerHTML += `
                <article class="card-producto">
                    <img src="${prod.imagen}" alt="${prod.nombre}">
                    <div class="card-cuerpo">
                        <h3>${prod.nombre}</h3>
                        <p>${prod.descripcion}</p>
                        <span class="precio">$${prod.precio}</span>
                    </div>
                </article>
            `;
        });
    } catch (error) {
        mostrarMensaje("No se pudo cargar el catalogo", "error");
    }
}

// Escucha el clic en el boton "Cerrar Sesion"
btnSalir.addEventListener("click", async () => {
    // Envia peticion POST a /logout para destruir sesion y cookie
    const respuesta = await fetch("/logout", { method: "POST" });
    const datos = await respuesta.json();

    if (respuesta.ok) {
        mostrarMensaje(datos.mensaje, "exito");
        // Espera 1 segundo para que se vea el mensaje y regresa al login
        setTimeout(() => {
            window.location.href = "/Paginas/login.html";
        }, 1000);
    }
});

// Carga el catalogo automaticamente al abrir la pagina
cargarCatalogo();