// ============================================
// SISTEMA DE CAFETERÍA - CÓDIGO DOCUMENTADO
// ============================================

// Objeto que almacena los usuarios registrados en el sistema.
// Cada clave es el nombre de usuario, y el valor es otro objeto con:
// - password: contraseña del usuario.
// - rol: puede ser "cliente", "caja" o "admin".
const usuarios = {
  "ClienteUCV": { password: "Central_123", rol: "cliente" },
  "caja_01": { password: "Cajero#123", rol: "caja" },
  "adminRoot": { password: "cafetinAdmin", rol: "admin" }
};

// Variable que guarda el nombre del usuario que ha iniciado sesión actualmente.
// Inicialmente es null porque nadie ha iniciado sesión.
let usuarioActual = null;

// Lista de productos disponibles en la cafetería.
// Cada producto es un objeto con:
// - nombre: nombre del producto.
// - precio: precio en unidades monetarias.
// - imagen: ruta de la imagen del producto (para mostrarla en el catálogo).
let productos = [
  { nombre: "Café", precio: 2, imagen: "imagenes/cafe.jpg" },
  { nombre: "Empanada", precio: 3, imagen: "imagenes/empanada.jpg" },
  { nombre: "Jugo Natural", precio: 3, imagen: "imagenes/jugo.jpg" },
  { nombre: "Arepa", precio: 4, imagen: "imagenes/arepa.jpg" }
];

// Carrito de compras del cliente actual. Almacena objetos de producto (referencias a los de la lista productos).
let carrito = [];

// Historial de compras realizadas. Es un arreglo de strings que describen cada compra.
let historial = [];

// ============================================
// FUNCIONES DE LOGIN Y REGISTRO
// ============================================

/**
 * Función que maneja el inicio de sesión.
 * Se asume que existen en el HTML elementos con ids: "usuario", "password", "loginSection", "dashboard", "usuarioActivo", "loginError".
 * Además, los botones de navegación por rol deben tener ids: "btnCatalogo", "btnCaja", "btnAdmin".
 */
function login() {
  // Obtiene los valores de los campos de texto y elimina espacios en blanco al inicio y final.
  let user = usuario.value.trim();    // usuario es el input con id="usuario"
  let pass = password.value.trim();   // password es el input con id="password"

  // Verifica si el usuario existe en el objeto usuarios y si la contraseña coincide.
  if (usuarios[user] && usuarios[user].password === pass) {
    // Si es correcto, guarda el nombre de usuario en la variable global.
    usuarioActual = user;
    // Oculta la sección de login agregando la clase "hidden".
    loginSection.classList.add("hidden");
    // Muestra el dashboard (panel principal) quitando la clase "hidden".
    dashboard.classList.remove("hidden");
    // Actualiza el texto del elemento que muestra el usuario activo.
    usuarioActivo.textContent = "Usuario: " + user;

    // Configura la interfaz según el rol del usuario.
    configurarRol(usuarios[user].rol);
    // Muestra la vista de inicio (suponiendo que existe un elemento con id="inicio").
    mostrarVista('inicio');
  } else {
    // Si las credenciales son incorrectas, muestra un mensaje de error.
    loginError.textContent = "Credenciales incorrectas";
  }
}

/**
 * Función que permite registrar un nuevo usuario.
 * Se asumen elementos con ids: "nuevoUsuario", "nuevoPassword", "registroMensaje".
 */
function registrar() {
  // Obtiene los valores de los campos de registro.
  let user = nuevoUsuario.value.trim();    // input para nuevo usuario
  let pass = nuevoPassword.value.trim();   // input para nueva contraseña

  // Verifica que ambos campos no estén vacíos.
  if (!user || !pass) {
    registroMensaje.textContent = "Complete los campos.";
    return; // Sale de la función sin continuar.
  }

  // Comprueba si el nombre de usuario ya existe en el objeto usuarios.
  if (usuarios[user]) {
    registroMensaje.textContent = "Usuario ya existe.";
    return;
  }

  // Si todo está bien, agrega el nuevo usuario al objeto usuarios.
  // Por defecto, el rol es "cliente".
  usuarios[user] = { password: pass, rol: "cliente" };
  // Muestra mensaje de éxito.
  registroMensaje.textContent = "Registrado correctamente.";
}

// ============================================
// CONFIGURACIÓN SEGÚN ROL
// ============================================

/**
 * Muestra u oculta los botones de navegación según el rol del usuario.
 * @param {string} rol - El rol del usuario ("cliente", "caja", "admin").
 */
function configurarRol(rol) {
  // Muestra el botón del catálogo solo si el rol es "cliente".
  btnCatalogo.style.display = rol === "cliente" ? "inline-block" : "none";
  // Muestra el botón de caja solo si el rol es "caja".
  btnCaja.style.display = rol === "caja" ? "inline-block" : "none";
  // Muestra el botón de administración solo si el rol es "admin".
  btnAdmin.style.display = rol === "admin" ? "inline-block" : "none";
}

// ============================================
// CAMBIO DE VISTAS
// ============================================

/**
 * Cambia la vista visible en el dashboard.
 * @param {string} id - El id del elemento que se debe mostrar (ej: "inicio", "catalogo", etc.).
 */
function mostrarVista(id) {
  // Selecciona todos los elementos con clase "vista" y les añade la clase "hidden" para ocultarlos.
  document.querySelectorAll(".vista").forEach(v => v.classList.add("hidden"));
  // Quita la clase "hidden" del elemento con el id proporcionado, haciéndolo visible.
  document.getElementById(id).classList.remove("hidden");

  // Si la vista a mostrar es "catalogo", llama a la función que muestra los productos.
  if (id === "catalogo") mostrarCatalogo();
  // Si es "caja", llama a la función que prepara la vista de caja.
  if (id === "caja") mostrarCaja();
  // Si es "admin", llama a la función que prepara la vista de administración.
  if (id === "admin") mostrarAdmin();
}

// ============================================
// FUNCIONES PARA EL CLIENTE
// ============================================

/**
 * Muestra el catálogo de productos en la vista del cliente.
 * Se asume que existe un elemento con id="productos" donde se insertarán las tarjetas.
 */
function mostrarCatalogo() {
  // Obtiene el contenedor donde se mostrarán los productos.
  // Nota: productosDiv no está declarado con let/const, pero se asigna a una variable global implícita.
  productosDiv = document.getElementById("productos");
  // Limpia el contenido previo del contenedor.
  productosDiv.innerHTML = "";

  // Recorre el arreglo de productos.
  productos.forEach((p, i) => {
    // Para cada producto, agrega al innerHTML una tarjeta (div con clase "card").
    // Incluye la imagen, nombre, precio y un botón que llama a agregarCarrito(i).
    productosDiv.innerHTML += `
      <div class="card">
        <img src="${p.imagen}">
        <h4>${p.nombre}</h4>
        <p>$${p.precio}</p>
        <button onclick="agregarCarrito(${i})">Añadir</button>
      </div>`;
  });
}

/**
 * Agrega un producto al carrito.
 * @param {number} i - Índice del producto en el arreglo "productos".
 */
function agregarCarrito(i) {
  // Agrega al arreglo carrito el objeto producto completo (por referencia).
  carrito.push(productos[i]);
  // Actualiza la visualización del carrito.
  actualizarCarrito();
}

/**
 * Actualiza la interfaz del carrito: muestra los productos agregados, el total y el contador.
 * Se asumen elementos con ids: "carrito", "contador", "subtotal".
 */
function actualizarCarrito() {
  // Obtiene el contenedor donde se listan los productos del carrito.
  carritoDiv = document.getElementById("carrito");
  carritoDiv.innerHTML = ""; // Limpia el contenido.
  let total = 0; // Variable para acumular el precio total.

  // Recorre cada elemento del carrito.
  carrito.forEach((p, i) => {
    // Agrega un párrafo con el nombre, precio y un botón para eliminar el producto.
    carritoDiv.innerHTML += `
      <p>${p.nombre} - $${p.precio}
      <button onclick="eliminarCarrito(${i})">X</button></p>`;
    total += p.precio; // Suma el precio al total.
  });

  // Actualiza el contador de productos (suponiendo elemento con id="contador").
  contador.textContent = carrito.length;
  // Actualiza el subtotal (elemento con id="subtotal").
  subtotal.textContent = total;
}

/**
 * Elimina un producto del carrito según su índice.
 * @param {number} i - Índice del producto en el arreglo "carrito".
 */
function eliminarCarrito(i) {
  // Elimina un elemento en la posición i del arreglo carrito.
  carrito.splice(i, 1);
  // Vuelve a dibujar el carrito actualizado.
  actualizarCarrito();
}

/**
 * Confirma la compra actual: registra en el historial y vacía el carrito.
 */
function confirmarCompra() {
  // Si el carrito está vacío, no hace nada.
  if (carrito.length === 0) return;

  // Agrega una entrada al historial. El texto incluye el subtotal (que es el contenido del elemento subtotal).
  historial.push("Compra por $" + subtotal.textContent);
  // Actualiza la visualización del historial.
  actualizarHistorial();
  // Vacía el carrito.
  carrito = [];
  // Actualiza la interfaz del carrito.
  actualizarCarrito();
}

/**
 * Actualiza la lista del historial de compras.
 * Se asume un elemento con id="historial".
 */
function actualizarHistorial() {
  historialDiv = document.getElementById("historial");
  historialDiv.innerHTML = ""; // Limpia la lista.
  // Recorre el arreglo historial y agrega cada elemento como un <li>.
  historial.forEach(h => historialDiv.innerHTML += `<li>${h}</li>`);
}

// ============================================
// FUNCIONES PARA CAJA
// ============================================

/**
 * Prepara la vista de caja, mostrando la lista de productos y el total.
 * Se asumen elementos con ids: "venta" y "totalCaja".
 */
function mostrarCaja() {
  // Obtiene el contenedor donde se listarán los productos.
  venta.innerHTML = ""; // Limpia.
  let total = 0; // Acumulador.

  // Recorre todos los productos.
  productos.forEach(p => {
    // Muestra cada producto con su nombre y precio.
    venta.innerHTML += `<p>${p.nombre} - $${p.precio}</p>`;
    total += p.precio; // Suma al total.
  });

  // Muestra el total acumulado en el elemento correspondiente.
  totalCaja.textContent = total;
}

/**
 * Simula la emisión de un recibo de compra.
 * Se asume un elemento con id="mensajeRecibo".
 */
function emitirRecibo() {
  mensajeRecibo.textContent = "Recibo Emitido ¡Gracias por su compra!";
}

// ============================================
// FUNCIONES PARA ADMINISTRADOR
// ============================================

/**
 * Muestra la lista de productos para que el administrador pueda gestionarlos.
 * Se asume un elemento con id="listaAdmin".
 */
function mostrarAdmin() {
  listaAdmin.innerHTML = ""; // Limpia el contenido.
  // Recorre los productos.
  productos.forEach((p, i) => {
    // Para cada producto, muestra un párrafo con nombre, precio y un botón para eliminarlo.
    listaAdmin.innerHTML += `
      <p>${p.nombre} - $${p.precio}
      <button onclick="eliminarProducto(${i})">Eliminar</button></p>`;
  });
}

/**
 * Agrega un nuevo producto a la lista de productos.
 * Se asumen elementos con ids: "nuevoNombre", "nuevoPrecio", "nuevaImagen", "adminMensaje".
 */
function agregarProducto() {
  // Obtiene los valores de los campos.
  let nombre = nuevoNombre.value.trim();
  let precio = parseFloat(nuevoPrecio.value); // Convierte el string a número decimal.
  let imagen = nuevaImagen.value.trim();

  // Valida que ningún campo esté vacío.
  if (!nombre || !precio || !imagen) {
    adminMensaje.textContent = "Complete los campos.";
    return;
  }

  // Agrega el nuevo producto al arreglo productos.
  productos.push({ nombre, precio, imagen });
  // Mensaje de éxito.
  adminMensaje.textContent = "Producto agregado.";
  // Vuelve a mostrar la lista de productos actualizada.
  mostrarAdmin();
}

/**
 * Elimina un producto del arreglo productos.
 * @param {number} i - Índice del producto a eliminar.
 */
function eliminarProducto(i) {
  // Elimina el producto en la posición i.
  productos.splice(i, 1);
  // Refresca la vista de administración.
  mostrarAdmin();
}

// ============================================
// FUNCIÓN DE CIERRE DE SESIÓN
// ============================================

/**
 * Cierra la sesión recargando la página. Esto vuelve al estado inicial.
 */
function logout() {
  location.reload();
}
