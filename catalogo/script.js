// Lista de productos
const productos = [
    {
        nombre: "Monitor HD 20'' LG",
        descripcion: "Monitor de 20 pulgadas con resolución HD.",
        precio: 599.99,
        imagen: "img1.png"
    },
    {
        nombre: "Monitor LED IPS Full HD 21.5'' LG",
        descripcion: "Monitor de última generación con resolución HD.",
        precio: 899.99,
        imagen: "img2.png"
    },
    {
        nombre: "Monitor Swift OLED 34''ASUS ROG",
        descripcion: "Monitor ligero y potente, ideal para trabajo y estudio.",
        precio: 1399.99,
        imagen: "img3.png"
    },
    {
        nombre: "Monitor Retro Crt 13.5'' Dell",
        descripcion: "Monitor de 13 pulgadas alta resolucion.",
        precio: 2499.99,
        imagen: "img4.png"
    }
];

// Referencia al contenedor del catálogo
const catalogo = document.getElementById('catalogo');

// Función para crear una tarjeta de producto
function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

// Función para renderizar el catálogo
function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

// Ejecutar la función al cargar la página
window.onload = renderizarCatalogo;