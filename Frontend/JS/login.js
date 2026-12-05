/*
 * LOGICA DEL LOGIN EN EL NAVEGADOR 
 * Que hace? Captura los datos que escribe el usuario, los envia al Backend con fetch(),
 * muestra mensajes visuales si hay error (sin recargar ni redirigir) y redirige al catalogo si entra.
 */

// Obtiene referencias a los elementos del HTML usando su atributo "id"
const formLogin = document.getElementById("form-login");
const mensajeBox = document.getElementById("mensaje-interfaz");

// Funcion auxiliar para mostrar mensajes bonitos en la interfaz
function mostrarMensaje(texto, tipo) {
    mensajeBox.textContent = texto; // Escribe el texto dentro del div
    mensajeBox.className = `mensaje ${tipo}`; // Le aplica clase "error" (rojo) o "exito" (verde)
}

// Revisa si el usuario ya tiene una cookie valida de 30 min al abrir la pagina
async function revisarSesionActiva() {
    const res = await fetch("/catalogo-datos");
    // Si el servidor responde OK (200), significa que ya estaba logueado y lo manda al catalogo
    if (res.ok) {
        window.location.href = "/Paginas/catalogo.html";
    }
}

// Escucha el momento en que el usuario presiona "Iniciar Sesion"
formLogin.addEventListener("submit", async (e) => {
    // Evita que el navegador recargue la pagina y muestre el JSON crudo del servidor
    e.preventDefault();

    // Lee lo que el usuario escribio en las cajas de texto
    const correo = document.getElementById("correo").value;
    const password = document.getElementById("password").value;

    try {
        // Envia una solicitud HTTP POST al servidor con los datos en formato JSON
        const respuesta = await fetch("/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ correo, password }) // Convierte el objeto JS a texto JSON
        });

        // Convierte la respuesta JSON del servidor a un objeto manejable en JS
        const datos = await respuesta.json();

        // Si hubo error (correo no existe o contrasena mal), NO redirige: solo avisa en rojo
        if (!respuesta.ok) {
            mostrarMensaje(datos.mensaje, "error");
            return;
        }

        // Si todo salio bien, muestra mensaje verde y espera antes de redirigir
        mostrarMensaje(datos.mensaje, "exito");
        setTimeout(() => {
            window.location.href = "/Paginas/catalogo.html";
        }, 1200);

    } catch (error) {
        // Si el servidor esta apagado o falla la red, muestra aviso amigable
        mostrarMensaje("Error de conexion con el servidor", "error");
    }
});

// Ejecuta la verificacian apenas carga la pagina
revisarSesionActiva();