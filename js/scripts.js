const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const links = navLinks.querySelectorAll("a")


//Menú desplegable para responsive
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    if(navLinks.classList.contains("active")){
        menuBtn.innerHTML= "✕";
        menuBtn.setAttribute("aria-expanded", "true")
    } else{
        menuBtn.innerHTML= "☰"
        menuBtn.setAttribute("aria-expanded", "false")

    }
});

links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.innerHTML = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    })
})


//Slider Galeria

const contenedorGaleria = document.querySelector('.contenedor-galeria');
const imagenes = document.querySelectorAll('.item-galeria');
const indicadores = document.getElementById('indicadores');

//Crear puntos dinámicamente
imagenes.forEach((_, index) => {
    const div = document.createElement('div');
    div.classList.add('punto');
    if (index === 0) div.classList.add('activo');
    div.addEventListener('click', () => moverAImagen(index));
    indicadores.appendChild(div);
});

function actualizarIndicadores() {
    document.querySelectorAll('.punto').forEach((p, i) => {
        p.classList.toggle('activo', i === posicionActualGaleria);
    });
}

let posicionActualGaleria = 0;

document.querySelector('.boton-anterior').addEventListener('click', () => {
    navegadorGaleria(-1);
});

document.querySelector('.boton-siguiente').addEventListener('click', () => {
    navegadorGaleria(1);
});

function navegadorGaleria(direction) {
    const totalImages = imagenes.length;
    posicionActualGaleria = (posicionActualGaleria + direction + totalImages) % totalImages;
    contenedorGaleria.style.transform = `translateX(-${posicionActualGaleria * 100}%)`;
    actualizarIndicadores();
}

function moverAImagen(index) {
    posicionActualGaleria = index;
    contenedorGaleria.style.transform = `translateX(-${posicionActualGaleria * 100}%)`;
    actualizarIndicadores();
}

//Auto-play para el cambia de imagen cada 4 segundos
setInterval(() => {
    navegadorGaleria(1);
}, 4000);


//Slider Categorias
let posicionActualCategoria = 0;

function navegadorCategoria(direction) {
    const contenedor = document.querySelector('.contenedor-categorias');
    const tarjetas = document.querySelectorAll('.tarjeta-categoria');
    
    // Calculamos cuántas tarjetas caben en pantalla (ejemplo: 4 en desktop)
    const itemsPorPantalla = window.innerWidth > 768 ? 4 : 2;
    const totalTarjetas = tarjetas.length;
    
    // Incrementamos la posición
    posicionActualCategoria += direction;

    // Lógica para el "loop" infinito
    if (posicionActualCategoria < 0) {
        posicionActualCategoria = totalTarjetas - itemsPorPantalla;
    } else if (posicionActualCategoria > totalTarjetas - itemsPorPantalla) {
        posicionActualCategoria = 0;
    }

    // Calculamos el desplazamiento basado en el ancho de una tarjeta
    const anchoTarjeta = tarjetas[0].offsetWidth + 20; // 20 es el gap
    contenedor.style.transform = `translateX(-${posicionActualCategoria * anchoTarjeta}px)`;
}


// Base de datos para mostrar los productos
const productosDB= [
    { id: 1, nombre: "Arroz Blanco", img: "assets/img/categorias/abarrotes.webp", precio: "7" },
    { id: 2, nombre: "Frijol Negro", img: "assets/img/categorias/abarrotes.webp", precio: "8" },
    { id: 3, nombre: "Azúcar Refinada", img: "assets/img/categorias/abarrotes.webp", precio: "6" },
    { id: 4, nombre: "Aceite Vegetal", img: "assets/img/categorias/abarrotes.webp", precio: "15" },
    { id: 5, nombre: "Leche Entera", img: "assets/img/categorias/abarrotes.webp", precio: "12" },
    { id: 6, nombre: "Café Molido", img: "assets/img/categorias/abarrotes.webp", precio: "25" },
    { id: 7, nombre: "Pasta de Tomate", img: "assets/img/categorias/abarrotes.webp", precio: "5" },
    { id: 8, nombre: "Sal de Mesa", img: "assets/img/categorias/abarrotes.webp", precio: "3" },
    { id: 9, nombre: "Harina de Trigo", img: "assets/img/categorias/abarrotes.webp", precio: "9" },
    { id: 10, nombre: "Avena Instantánea", img: "assets/img/categorias/abarrotes.webp", precio: "11" },
    { id: 11, nombre: "Jabón de Baño", img: "assets/img/categorias/abarrotes.webp", precio: "4" },
    { id: 12, nombre: "Champú", img: "assets/img/categorias/abarrotes.webp", precio: "22" },
    { id: 13, nombre: "Pasta Dental", img: "assets/img/categorias/abarrotes.webp", precio: "14" },
    { id: 14, nombre: "Detergente en Polvo", img: "assets/img/categorias/abarrotes.webp", precio: "18" },
    { id: 15, nombre: "Suavizante de Telas", img: "assets/img/categorias/abarrotes.webp", precio: "20" },
    { id: 16, nombre: "Papel Higiénico", img: "assets/img/categorias/abarrotes.webp", precio: "30" },
    { id: 17, nombre: "Cereal de Maíz", img: "assets/img/categorias/abarrotes.webp", precio: "28" },
    { id: 18, nombre: "Mantequilla", img: "assets/img/categorias/abarrotes.webp", precio: "13" },
    { id: 19, nombre: "Queso Fresco", img: "assets/img/categorias/abarrotes.webp", precio: "25" },
    { id: 20, nombre: "Yogur Natural", img: "assets/img/categorias/abarrotes.webp", precio: "10" },
    { id: 21, nombre: "Salsa de Soya", img: "assets/img/categorias/abarrotes.webp", precio: "12" },
    { id: 22, nombre: "Mayonesa", img: "assets/img/categorias/abarrotes.webp", precio: "16" },
    { id: 23, nombre: "Mostaza", img: "assets/img/categorias/abarrotes.webp", precio: "8" },
    { id: 24, nombre: "Vinagre Blanco", img: "assets/img/categorias/abarrotes.webp", precio: "6" },
    { id: 25, nombre: "Atún en Agua", img: "assets/img/categorias/abarrotes.webp", precio: "11" },
    { id: 26, nombre: "Sardinas", img: "assets/img/categorias/abarrotes.webp", precio: "9" },
    { id: 27, nombre: "Galletas Saladas", img: "assets/img/categorias/abarrotes.webp", precio: "7" },
    { id: 28, nombre: "Pan Blanco", img: "assets/img/categorias/abarrotes.webp", precio: "12" },
    { id: 29, nombre: "Mermelada de Fresa", img: "assets/img/categorias/abarrotes.webp", precio: "15" },
    { id: 30, nombre: "Cacao en Polvo", img: "assets/img/categorias/abarrotes.webp", precio: "20" },
    // ... agrega todos los productos que quieras
];

const ITEMS_POR_PAGINA = 24;
let paginaActual = 1;
let productosFiltrados = [...productosDB];

const contenedor = document.getElementById('contenedor-productos');
const input = document.getElementById('inputBusqueda');

function renderizarProductos(pagina) {
    contenedor.innerHTML = "";
    const inicio = (pagina - 1) * ITEMS_POR_PAGINA;
    const fin = inicio + ITEMS_POR_PAGINA;
    const productosPagina = productosFiltrados.slice(inicio, fin);

    if (productosPagina.length === 0) {
        contenedor.innerHTML = "<p>No existen productos que coincidan con la búsqueda.</p>";
        return;
    }

    productosPagina.forEach(p => {
        contenedor.innerHTML += `
            <div class="tarjeta">
                <h3>${p.nombre}</h3>
                <img src=${p.img}>
                <p>Q. ${p.precio}</p>
                <div class="botones-accion">
                    <button class="btn-accion"><i class='fas fa-cart-plus'></i></button>
                    <button class="btn-accion"><i class='far fa-heart'></i></button>
                    <button class="btn-comprar">Comprar</button>
                </div>
            </div>
        `;
    });
    renderizarBotones();
}

function renderizarBotones() {
    const paginacion = document.getElementById('paginacion-numeros');
    paginacion.innerHTML = "";
    const totalPaginas = Math.ceil(productosFiltrados.length / ITEMS_POR_PAGINA);

    for (let i = 1; i <= totalPaginas; i++) {
        const btn = document.createElement('button');
        btn.innerText = i;
        if (i === paginaActual) btn.className = 'btn-activo';
        btn.onclick = () => { paginaActual = i; renderizarProductos(i); };
        paginacion.appendChild(btn);
    }
}

document.getElementById('btnBuscar').addEventListener('click', () => {
    const termino = input.value.toLowerCase();
    productosFiltrados = productosDB.filter(p => p.nombre.toLowerCase().includes(termino));
    paginaActual = 1;
    renderizarProductos(1);
});

renderizarProductos(1);


document.querySelector('.categoria-anterior').addEventListener('click', () => navegadorCategoria(-1));
document.querySelector('.categoria-siguiente').addEventListener('click', () => navegadorCategoria(1));

//Envio del formulario, push correo electrónico
const $form = document.querySelector("#formulario")
const $buttonMailto = document.querySelector("#envioCorreo")
$form.addEventListener("submit", handleSubmit)

function handleSubmit(event){
    event.preventDefault()
    const form = new FormData(this)
    console.log(form.get("nombre"))
    console.log(form.get("correo"))
    console.log(form.get("tel"))
    console.log(form.get("mensaje"))

    $buttonMailto.setAttribute("href", `mailto:ceduelvalleant@gmail.com?subject=${form.get("nombre")}${form.get("correo")}&body=${form.get("mensaje")}`)
    $buttonMailto.click()
}


//Ventana emergente
const tarjetas = document.querySelectorAll(".tarjeta");
const modo = document.getElementById("modoTarjeta");
const modoImg = document.getElementById("modoImg");
const modoTitulo = document.getElementById("modoTitulo");
const modoDescripcion = document.getElementById("modoDescripcion");
const cerrarModo = document.getElementById("cerrarModo");

//Información para las tarjetas
const infoHobbies = {
    "atletismo": {
        titulo: "Atletismo",
        descripcion: "Me apasiona el entrenamiento constante y la disciplina que el atletismo aporta a mi rutina. Correr me ayuda a mantener la mente enfocada y superar mis propios límites físicas."
    },
    "comic": {
        titulo: "Cómics",
        descripcion: "Disfruto enormemente de las novelas gráficas y las historietas. Es una excelente combinación de arte visual, diseño de personajes y narrativas creativas."
    },
    "libros": {
        titulo: "Libros",
        descripcion: "En la lectura he econtrado un mundo lleno de posivilidades \nMis favoritos: \nDemian - Hermann Hesse \nHarry Potter - JK Rowling \nMitos Griegos - Mary Pope Osborne \nEl jardin de las mariposas - Dot Hutchison"
    },
    "luna": {
        titulo: "Astronomía",
        descripcion: "Observar el cielo nocturno y seguir las fases de la luna es uno de mis pasatiempos favoritos. Me fascina la inmensidad del espacio y la naturaleza."
    },
    "musica": {
        titulo: "Música",
        descripcion: "La música es mi compañera indispensable mientras programo y diseño algo divertido. Disfruto descubrir nuevos géneros y ritmos de diferentes partes del mundo."
    },
    "peliculas": {
        titulo: "Cine y Películas",
        descripcion: "Me encanta elos guiones de ciencia ficción y los thrillers psicológicos que desafían al espectador con giros inesperados."
    }
};

//Asignar el evento clic a cada tarjeta
tarjetas.forEach(tarjeta => {
    tarjeta.addEventListener("click", () => {
        const img = tarjeta.querySelector("img");
        const altText = img.getAttribute("alt").toLowerCase();

        if (infoHobbies[altText]) {
            modoImg.src = img.src;
            modoTitulo.textContent = infoHobbies[altText].titulo;
            modoDescripcion.textContent = infoHobbies[altText].descripcion;
            
            modo.classList.add("show");
            document.body.style.overflow = "hidden"; //Deshabilita el scroll del fondo
        }
    });
});

//Cerrar la ventana 
cerrarModo.addEventListener("click", () => {
    modo.classList.remove("show");
    document.body.style.overflow = "auto"; //Habilita el scroll nuevamente
});

//Cerrar si el usuario hace clic afuera de la caja del contenido
window.addEventListener("click", (event) => {
    if (event.target === modo) {
        modo.classList.remove("show");
        document.body.style.overflow = "auto";
    }
});
