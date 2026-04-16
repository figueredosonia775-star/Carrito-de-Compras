/**
 * Lógica del Carrito de Compras Profesional
 */

// 1. Array de productos disponibles y sus respectivas imagenes
const productos = [
    { id: 1, nombre: "Mouse Gamer", precio: 150000, imagen: "IMAGEN/mouse.jpg" },
    { id: 2, nombre: "Teclado Mecánico", precio: 350000, imagen: "IMAGEN/teclado.jpg" },
    { id: 3, nombre: "Monitor 24'", precio: 1200000, imagen: "IMAGEN/monitor.jpg" },
    { id: 4, nombre: "Auriculares Pro", precio: 250000, imagen: "IMAGEN/auriculares.jpg" },
    { id: 5, nombre: "Pad Mouse XL", precio: 85000, imagen: "IMAGEN/pad.jpg" }
];

// 2. Inicialización del carrito desde LocalStorage o vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

document.addEventListener('DOMContentLoaded', () => {
    renderizarProductos();
    renderizarCarrito();
    
    // Fecha para el comprobante
    document.getElementById('fecha-actual').innerText = "Fecha: " + new Date().toLocaleDateString();

    // Listener para el filtro de búsqueda
    document.getElementById('filtro-nombre').addEventListener('input', (e) => {
        renderizarProductos(e.target.value);
    });

    // Listener para descargar PDF
    document.getElementById('btn-pdf').addEventListener('click', generarComprobantePDF);
});

// Función para mostrar productos con opción de filtrado
function renderizarProductos(filtro = "") {
    const contenedor = document.getElementById('lista-productos');
    contenedor.innerHTML = "";

    const productosFiltrados = productos.filter(p => 
        p.nombre.toLowerCase().includes(filtro.toLowerCase())
    );

    productosFiltrados.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${prod.imagen}" alt="${prod.nombre}" class="product-image">
            <h3>${prod.nombre}</h3>
            <p>Precio: ${prod.precio.toLocaleString()} GS.</p>
            <button class="btn-add" onclick="agregarAlCarrito(${prod.id})">
                <i class="fas fa-plus"></i> Agregar
            </button>
        `;
        contenedor.appendChild(card);
    });
}

// 3. Función para agregar al carrito y persistir
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    if (producto) {
        carrito.push(producto);
        guardarLocalStorage();
        renderizarCarrito();
    }
}

// Guardar en LocalStorage
function guardarLocalStorage() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// 4. Mostrar carrito dinámicamente y calcular total
function renderizarCarrito() {
    const tbody = document.getElementById('carrito-body');
    const totalMonto = document.getElementById('total-monto');
    tbody.innerHTML = "";
    let acumulado = 0;

    carrito.forEach((item, index) => {
        acumulado += item.precio;
        const row = document.createElement('tr');
        row.innerHTML = ` 
            <td class="no-print" style="width: 50px;"><img src="${item.imagen}" class="cart-img-thumb"></td>
            <td>${item.nombre}</td>
            <td>${item.precio.toLocaleString()}</td>
            <td class="no-print">
                <button onclick="eliminarDelCarrito(${index})" style="color:red; border:none; background:none; cursor:pointer;">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });

    totalMonto.innerText = acumulado.toLocaleString();
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    guardarLocalStorage();
    renderizarCarrito();
}

// 5. Generar Comprobante PDF usando html2pdf
function generarComprobantePDF() {
    const elemento = document.getElementById('comprobante');
    const opt = {
        margin: 1,
        filename: 'Comprobante_Compra.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(elemento).save();
}