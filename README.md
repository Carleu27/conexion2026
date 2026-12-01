# CONEXIÓN 2026 🎟️ - PRIMERA ENTREGA


## 📌 Descripción del proyecto


El proyecto Front-End realizado para **Talento Lab**. Es un sitio web para un evento ficticio denominado **Conexion 2026**, donde el usuario puede consultar información del evento, comprar entradas y merchandising mediante un carrito de compras, y enviar una consulta a través de un formulario de contacto.

El proyecto comenzó en una primera entrega con HTML y CSS estructura, diseño y maquetación) y en esta entrega final se incorporó **Javascript** para sumar interacción, consumo de una API y carrito de compras.

## 🌐 Proyecto publicado

El proyecto fue publicado utilizando *Vercel* para facilitar la visualización del sitio web en línea.

**[Ver Conexión 2026](https://conexion2026.vercel.app/)**


## 🖥️ Secciones del sitio

- **Inicio:** presentación del evento, información principal, fecha, horario, ubicación y reseñas de asistentes.
- **Entradas:** entradas General y VIP, merchandising oficial cargado desde una API y carrito de compras.
- **Contacto:** información de contacto, formulario con validación y mapa de ubicación.

## ⚙️ Funcionalidades con JavaScript

- **Consumo de API REST:** el merchandising se obtiene con `fetch` desde [Fake Store API](https://fakestoreapi.com/) usando `async/await`, con manejo de errores (`response.ok` y `try/catch`).
- **Renderizado dinámico:** los productos se muestran en tarjetas con imagen, título y precio.
- **Carrito de compras:**
  - Agregar entradas y productos.
  - Contador dinámico en el menú.
  - Lista con cantidad, precio, subtotal y total.
  - Editar cantidades y eliminar productos.
  - Simulación de compra y vaciado del carrito.
  - Persistencia con `localStorage`: el carrito se mantiene al recargar o cambiar de página.
- **Formulario de contacto:** validación de campos requeridos y de formato de email, envío a Formspree con `fetch` y mensaje de confirmación.

> Los precios del merchandising son una simulación: el precio en USD de la API se multiplica por 1000 para mostrarlo en pesos.

## 📩 Formulario de contacto (Formspree)

El formulario permite ingresar nombre, email, asunto y mensaje. Los datos se envían con método `POST` a **Formspree**, lo que permite recibir las consultas sin desarrollar un backend.

## ♿ Accesibilidad y SEO

- Estructura semántica (`header`, `nav`, `main`, `section`, `article`, `footer`).
- Atributo `alt` en todas las imágenes.
- `aria-label` en enlaces con íconos y botones del carrito.
- Navegación por teclado con estilos de foco visibles.
- Metaetiqueta `description` en cada página y encabezados con jerarquía lógica.

## 📱 Diseño responsive

- **Flexbox:** tarjetas de entradas y productos.
- **Grid:** reseñas y sección de contacto.
- **Media Queries:** adaptación a distintos tamaños de pantalla, con menú hamburguesa en móvil.

## 🎨 Tecnologías utilizadas

- HTML5
- CSS3 (Flexbox, Grid, Media Queries)
- JavaScript (Fetch API, async/await, DOM, localStorage)

## 🧰 Recursos utilizados

- Google Fonts: tipografía Roboto
- Font Awesome: íconos de redes sociales y menú
- Formspree: formulario de contacto
- Fake Store API: productos del merchandising
- Vercel: publicación del proyecto

## 📁 Estructura del proyecto

```
conexion2026/
├── img/
├── js/
│   └── script.js
├── contacto.html
├── entrada.html
├── index.html
├── style.css
└── README.md
```

## 🚀 Instrucciones de instalación

1. Clonar el repositorio:
   ```
   git clone https://github.com/Carleu27/conexion2026.git
   ```
2. Abrir la carpeta del proyecto.
3. Abrir `index.html` en el navegador (o usar la extensión Live Server de VS Code).

No requiere instalar dependencias. Para que cargue la API se necesita conexión a internet.

## 👩‍💻 Autora

**Carmen Leonela Lamas**

Proyecto realizado como práctica de Front-End para **Talento Lab**.










