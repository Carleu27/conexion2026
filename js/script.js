// ---------- Formulario de contacto ----------
const formulario = document.getElementById("contactForm");
const mensajeExito = document.getElementById("message");

if (formulario) {
  formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = formulario.elements["name"].value.trim();
    const email = formulario.elements["email"].value.trim();
    const asunto = formulario.elements["subject"].value.trim();
    const mensaje = formulario.elements["message"].value.trim();
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!nombre || !asunto || !mensaje || !emailValido) {
      alert("Completá todos los campos con un email válido.");
      return;
    }

    try {
      const respuesta = await fetch(formulario.action, {
        method: "POST",
        body: new FormData(formulario),
        headers: { Accept: "application/json" },
      });
      if (!respuesta.ok) {
        throw new Error(`Error de servidor: ${respuesta.status}`);
      }
      formulario.reset();
      mensajeExito.style.display = "block";
    } catch (error) {
      console.error("Error al enviar el formulario:", error);
      alert("No pudimos enviar tu consulta. Intentá más tarde.");
    }
  });
}
const COTIZACION = 1000; // la API da precios en USD; simulamos pesos
const formato = (n) => n.toLocaleString("es-AR");

const contenedor = document.getElementById("productos-container");
const carritoContainer = document.getElementById("carrito-container");
const contadorCarrito = document.getElementById("contador-carrito");
const totalCarrito = document.getElementById("total-carrito");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// ---------- API: merchandising (async/await + errores) ----------
async function cargarProductos() {
  if (!contenedor) return;
  try {
    const respuesta = await fetch("https://fakestoreapi.com/products?limit=4");
    if (!respuesta.ok) {
      throw new Error(`Error de servidor: ${respuesta.status}`);
    }
    const productos = await respuesta.json();
    mostrarProductos(productos);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    contenedor.innerHTML =
      "<p>No pudimos cargar el merchandising. Intentá más tarde.</p>";
  }
}

function mostrarProductos(productos) {
  contenedor.innerHTML = "";
  productos.forEach((producto) => {
    const precio = Math.round(producto.price * COTIZACION);
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${producto.image}" alt="${producto.title}">
      <h3>${producto.title}</h3>
      <p class="precio">$${formato(precio)}</p>
      <button type="button">Añadir al carrito</button>
    `;
    card.querySelector("button").addEventListener("click", () => {
      agregarAlCarrito({
        id: `prod-${producto.id}`,
        title: producto.title,
        price: precio,
      });
    });
    contenedor.appendChild(card);
  });
}

// ---------- Entradas (General / VIP) ----------
document.querySelectorAll(".form-entrada").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const cantidad = parseInt(form.querySelector('input[type="number"]').value, 10);
    if (!cantidad || cantidad < 1) {
      alert("Ingresá una cantidad válida.");
      return;
    }
    agregarAlCarrito(
      {
        id: form.dataset.id,
        title: form.dataset.title,
        price: Number(form.dataset.price),
      },
      cantidad
    );
  });
});

// ---------- Carrito ----------
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarAlCarrito(producto, cantidad = 1) {
  const existente = carrito.find((i) => i.id === producto.id);
  if (existente) {
    existente.cantidad += cantidad;
  } else {
    carrito.push({ ...producto, cantidad });
  }
  guardarCarrito();
  renderCarrito();
}

function cambiarCantidad(id, delta) {
  const item = carrito.find((i) => i.id === id);
  if (!item) return;
  item.cantidad += delta;
  if (item.cantidad <= 0) return eliminarDelCarrito(id);
  guardarCarrito();
  renderCarrito();
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter((i) => i.id !== id);
  guardarCarrito();
  renderCarrito();
}

function renderCarrito() {
  const cantidadTotal = carrito.reduce((a, i) => a + i.cantidad, 0);
  if (contadorCarrito) contadorCarrito.textContent = cantidadTotal;

  if (!carritoContainer) return;
  carritoContainer.innerHTML = carrito.length ? "" : "<p>El carrito está vacío.</p>";

  carrito.forEach((item) => {
    const fila = document.createElement("div");
    fila.className = "carrito-item";
    fila.innerHTML = `
      <span class="carrito-nombre">${item.title}</span>
      <span>$${formato(item.price)}</span>
      <button type="button" aria-label="Restar uno">-</button>
      <span>${item.cantidad}</span>
      <button type="button" aria-label="Sumar uno">+</button>
      <span>Subtotal: $${formato(item.price * item.cantidad)}</span>
      <button type="button" aria-label="Eliminar ${item.title}">Eliminar</button>
    `;
    const [restar, sumar, eliminar] = fila.querySelectorAll("button");
    restar.addEventListener("click", () => cambiarCantidad(item.id, -1));
    sumar.addEventListener("click", () => cambiarCantidad(item.id, 1));
    eliminar.addEventListener("click", () => eliminarDelCarrito(item.id));
    carritoContainer.appendChild(fila);
  });

  const total = carrito.reduce((a, i) => a + i.price * i.cantidad, 0);
  if (totalCarrito) totalCarrito.textContent = formato(total);
}

const btnVaciar = document.getElementById("btn-vaciar");
if (btnVaciar) {
  btnVaciar.addEventListener("click", () => {
    carrito = [];
    guardarCarrito();
    renderCarrito();
  });
}

const btnComprar = document.getElementById("btn-comprar");
if (btnComprar) {
  btnComprar.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }
    alert("¡Gracias por tu compra! (simulación)");
    carrito = [];
    guardarCarrito();
    renderCarrito();
  });
}

// ---------- Formulario de contacto ----------
const formulario = document.getElementById("contactForm");
const mensajeExito = document.getElementById("message");

if (formulario) {
  formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = formulario.elements["name"].value.trim();
    const email = formulario.elements["email"].value.trim();
    const asunto = formulario.elements["subject"].value.trim();
    const mensaje = formulario.elements["message"].value.trim();
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!nombre || !asunto || !mensaje || !emailValido) {
      alert("Completá todos los campos con un email válido.");
      return;
    }

    try {
      const respuesta = await fetch(formulario.action, {
        method: "POST",
        body: new FormData(formulario),
        headers: { Accept: "application/json" },
      });
      if (!respuesta.ok) {
        throw new Error(`Error de servidor: ${respuesta.status}`);
      }
      formulario.reset();
      mensajeExito.style.display = "block";
    } catch (error) {
      console.error("Error al enviar el formulario:", error);
      alert("No pudimos enviar tu consulta. Intentá más tarde.");
    }
  });
}

// ---------- Inicio ----------
cargarProductos();
renderCarrito();
