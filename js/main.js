/**
 * COSMOVANGUARDIA - LÓGICA DE INTERACTIVIDAD (JavaScript Puro)
 * Temática: Agencia de Turismo Espacial
 * Características: Renderizado dinámico, Búsqueda, Filtrado, Favoritos con LocalStorage, Simulación Interactiva
 * 
 * Prompt de IA utilizado para estructurar este archivo:
 * "Genera un archivo main.js en JavaScript puro que use variables let y const, estructuras de control if y ciclos 
 * (forEach, filter), arreglos y objetos, funciones personalizadas y funciones flecha, manipulación del DOM 
 * (querySelector, addEventListener e inyección HTML dinámico con innerHTML) para implementar: 
 * 1. Un sistema de favoritos persistente usando localStorage, 
 * 2. Búsqueda y filtrado dinámico de destinos en tiempo real, 
 * 3. Un modal interactivo para mostrar la telemetría y confirmación del formulario de simulación de vuelo 
 *    al hacer submit sin recargar la página."
 */

// 1. ARREGLO DE OBJETOS: Base de datos de destinos interestelares
const destinosData = [
    {
        id: 'mars',
        titulo: 'Marte: Domos de Olympus',
        categoria: 'Planetas',
        imagen: 'assets/dest_mars.png',
        descripcion: 'Habita la base científica más avanzada en las faldas de Olympus Mons. Explora los cañones de Valles Marineris y experimenta la vida con 1/3 de la gravedad terrestre.',
        duracion: '15 Días Terrestres',
        hospedaje: 'Domo Geodésico Premium',
        detalleLabel: 'Temperatura Promedio',
        detalleValor: '-55° C (interior regulado)',
        precio: 'CLP 12.5M'
    },
    {
        id: 'europa',
        titulo: 'Europa: Océano Subsuperficial',
        categoria: 'Lunas',
        imagen: 'assets/dest_europa.png',
        descripcion: 'Sumérgete en el océano líquido protegido por kilómetros de hielo perpetuo. Disfruta de la vista de Júpiter flotando sobre el horizonte helado y visita el hotel submarino Hydro-Abyss.',
        duracion: '45 Días Terrestres',
        hospedaje: 'Módulo Submarino Presurizado',
        detalleLabel: 'Atracción Principal',
        detalleValor: 'Safari Abisal Térmico',
        precio: 'CLP 45.0M'
    },
    {
        id: 'orion',
        titulo: 'Nebulosa de Orión: Vivero Estelar',
        categoria: 'Espacio Profundo',
        imagen: 'assets/dest_orion.png',
        descripcion: 'Navega en los bordes de la nebulosa más brillante del cielo nocturno. Sé testigo del nacimiento de nuevas estrellas desde el observatorio panorámico del crucero estelar Zenith.',
        duracion: '90 Días Terrestres',
        hospedaje: 'Camarote Presidencial en Nave Nodriza',
        detalleLabel: 'Espectáculo',
        detalleValor: 'Tormentas de Plasma Estelares',
        precio: 'CLP 120.0M'
    },
    {
        id: 'titan',
        titulo: 'Titán: Lagos de Metano',
        categoria: 'Lunas',
        imagen: 'assets/dest_titan.png',
        descripcion: 'Explora los inmensos lagos de hidrocarburos líquidos bajo la densa atmósfera de la luna más grande de Saturno. Hospédate en la estación flotante Kraken-Outpost.',
        duracion: '30 Días Terrestres',
        hospedaje: 'Cúpula Flotante de Titanio',
        detalleLabel: 'Atmósfera',
        detalleValor: 'Densa (95% Nitrógeno)',
        precio: 'CLP 28.5M'
    },
    {
        id: 'kepler',
        titulo: 'Kepler-186f: El Bosque Rojo',
        categoria: 'Planetas',
        imagen: 'assets/dest_kepler.png',
        descripcion: 'Viaja al primer exoplaneta de tamaño terrestre descubierto en la zona habitable. Camina entre vegetación de tonalidad rojiza adaptada a una estrella enana roja.',
        duracion: '120 Días Terrestres',
        hospedaje: 'Domo de Vidrio cuántico',
        detalleLabel: 'Gravedad',
        detalleValor: '1.1G (estable)',
        precio: 'CLP 180.0M'
    },
    {
        id: 'ceres',
        titulo: 'Estación Ceres: Cinturón de Asteroides',
        categoria: 'Espacio Profundo',
        imagen: 'assets/dest_ceres.png',
        descripcion: 'Sé testigo del corazón minero y comercial de la expansión humana. Visita los túneles tallados en roca dentro del planeta enano más grande de nuestra franja orbital.',
        duracion: '25 Días Terrestres',
        hospedaje: 'Estación Habitacional Ceres-3',
        detalleLabel: 'Actividad Principal',
        detalleValor: 'Minería e Intercambio Cósmico',
        precio: 'CLP 32.0M'
    }
];

// 2. OBJETO DE ESTADO: Mantiene los filtros activos y la búsqueda actual
const appState = {
    busqueda: '',
    categoria: 'todos',
    soloFavoritos: false
};

// 3. PERSISTENCIA: Inicializar favoritos desde LocalStorage
let favoritos = JSON.parse(localStorage.getItem('cosmoFavoritos')) || [];

// 4. SELECCIÓN DE ELEMENTOS DEL DOM
const contenedorDestinos = document.querySelector('#contenedor-destinos');
const inputBusqueda = document.querySelector('#input-busqueda');
const botonesCategoria = document.querySelectorAll('.filtro-boton');
const btnFavoritosToggle = document.querySelector('#btn-favoritos-toggle');
const formularioReserva = document.querySelector('#form-reservas');

// 5. FUNCIONES DE RENDERIZADO (Arrow Functions)
/**
 * Guarda los favoritos en LocalStorage
 */
const guardarFavoritosLS = () => {
    localStorage.setItem('cosmoFavoritos', JSON.stringify(favoritos));
};

/**
 * Renderiza dinámicamente las tarjetas de destinos filtradas
 */
const renderDestinos = (destinosFiltrados) => {
    // Limpiar contenedor
    contenedorDestinos.innerHTML = '';

    // Si no hay destinos que coincidan con la búsqueda
    if (destinosFiltrados.length === 0) {
        contenedorDestinos.innerHTML = `
            <div class="sin-resultados">
                <span class="sin-resultados-icono">🛸</span>
                <h3>Sin coordenadas de destino</h3>
                <p>No encontramos destinos estelares que coincidan con tus filtros actuales. Intenta otra búsqueda.</p>
            </div>
        `;
        return;
    }

    // Renderizar cada tarjeta
    destinosFiltrados.forEach(destino => {
        const esFavorito = favoritos.includes(destino.id);
        
        const tarjetaHTML = `
            <article class="destino-tarjeta" data-id="${destino.id}">
                <div class="destino-imagen-box">
                    <img src="${destino.imagen}" alt="${destino.titulo}" class="destino-imagen">
                    <span class="destino-categoria">${destino.categoria}</span>
                    <button class="destino-favorito-btn ${esFavorito ? 'activo' : ''}" data-id="${destino.id}" aria-label="Marcar como favorito">
                        ✦
                    </button>
                </div>
                <div class="destino-info">
                    <h3 class="destino-titulo">${destino.titulo}</h3>
                    <p class="destino-descripcion">
                        ${destino.descripcion}
                    </p>
                    <ul class="destino-detalles">
                        <li><strong>Duración:</strong> ${destino.duracion}</li>
                        <li><strong>Hospedaje:</strong> ${destino.hospedaje}</li>
                        <li><strong>${destino.detalleLabel}:</strong> ${destino.detalleValor}</li>
                    </ul>
                    <div class="destino-precio-reserva">
                        <div class="destino-precio">
                            <span class="precio-label">Desde</span>
                            <span class="precio-monto">${destino.precio}</span>
                        </div>
                        <a href="#planificador" class="boton-tarjeta-cta" onclick="seleccionarDestinoForm('${destino.id}')">Reservar ➔</a>
                    </div>
                </div>
            </article>
        `;
        contenedorDestinos.insertAdjacentHTML('beforeend', tarjetaHTML);
    });
};

/**
 * Filtra el arreglo de destinos basándose en el estado global
 */
const actualizarUI = () => {
    const filtrados = destinosData.filter(destino => {
        // Filtro por categoría
        const coincideCategoria = appState.categoria === 'todos' || destino.categoria === appState.categoria;

        // Filtro por texto de búsqueda
        const coincideBusqueda = destino.titulo.toLowerCase().includes(appState.busqueda) ||
                                 destino.descripcion.toLowerCase().includes(appState.busqueda) ||
                                 destino.categoria.toLowerCase().includes(appState.busqueda);

        // Filtro por favoritos
        const coincideFavorito = !appState.soloFavoritos || favoritos.includes(destino.id);

        return coincideCategoria && coincideBusqueda && coincideFavorito;
    });

    renderDestinos(filtrados);
};

/**
 * Añade o quita un destino de favoritos
 * @param {string} id ID del destino
 */
const toggleFavorito = (id) => {
    const index = favoritos.indexOf(id);
    if (index === -1) {
        favoritos.push(id);
    } else {
        favoritos.splice(index, 1);
    }
    guardarFavoritosLS();
    actualizarUI();
};

/**
 * Pre-selecciona un destino en el formulario al hacer click en Reservar
 * @param {string} id ID del destino
 */
window.seleccionarDestinoForm = (id) => {
    const selectDestino = document.querySelector('#destino-viaje');
    if (selectDestino) {
        selectDestino.value = id === 'mars' ? 'marte' : id;
    }
};

// 6. EVENTOS (EventListeners y Manipulación del DOM)

// Escuchar cambios en el input de búsqueda (en tiempo real)
if (inputBusqueda) {
    inputBusqueda.addEventListener('input', (e) => {
        appState.busqueda = e.target.value.toLowerCase().trim();
        actualizarUI();
    });
}

// Escuchar click en botones de categorías
botonesCategoria.forEach(boton => {
    boton.addEventListener('click', () => {
        // Quitar clase activa a todos y ponerla al actual
        botonesCategoria.forEach(b => b.classList.remove('activo'));
        boton.classList.add('activo');
        
        appState.categoria = boton.dataset.categoria;
        actualizarUI();
    });
});

// Escuchar click en botón para alternar ver solo favoritos
if (btnFavoritosToggle) {
    btnFavoritosToggle.addEventListener('click', () => {
        appState.soloFavoritos = !appState.soloFavoritos;
        
        if (appState.soloFavoritos) {
            btnFavoritosToggle.classList.add('activo');
            btnFavoritosToggle.innerHTML = '<span class="estrella-icono">✦</span> Ver Todos';
        } else {
            btnFavoritosToggle.classList.remove('activo');
            btnFavoritosToggle.innerHTML = '<span class="estrella-icono">✦</span> Ver Favoritos';
        }
        actualizarUI();
    });
}

// Delegación de eventos para los botones de favoritos dentro del contenedor de tarjetas
if (contenedorDestinos) {
    contenedorDestinos.addEventListener('click', (e) => {
        const btnFav = e.target.closest('.destino-favorito-btn');
        if (btnFav) {
            const id = btnFav.dataset.id;
            toggleFavorito(id);
        }
    });
}

// Control del Formulario de Simulación
if (formularioReserva) {
    formularioReserva.addEventListener('submit', (e) => {
        e.preventDefault();

        // Extraer valores
        const nombre = document.querySelector('#nombre').value;
        const email = document.querySelector('#email').value;
        const origenVal = document.querySelector('#origen').value;
        const destinoVal = document.querySelector('#destino-viaje').value;
        const fecha = document.querySelector('#fecha').value;
        
        // Obtener texto del puerto de origen
        const selectOrigen = document.querySelector('#origen');
        const origenTexto = selectOrigen.options[selectOrigen.selectedIndex].text;
        
        // Obtener texto del destino
        const selectDestino = document.querySelector('#destino-viaje');
        const destinoTexto = selectDestino.options[selectDestino.selectedIndex].text;

        // Obtener cabina seleccionada
        const radioCabina = document.querySelector('input[name="clase"]:checked');
        const cabinaTexto = radioCabina ? radioCabina.parentElement.textContent.replace('✦', '').trim() : 'No seleccionada';

        // Obtener servicios adicionales seleccionados
        const checkboxesServicios = document.querySelectorAll('input[name="servicios[]"]:checked');
        let serviciosSeleccionados = [];
        checkboxesServicios.forEach(cb => {
            serviciosSeleccionados.push(cb.parentElement.textContent.trim());
        });

        // Crear contenedor para el modal futurista si no existe
        let modal = document.querySelector('#modal-simulacion');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'modal-simulacion';
            modal.className = 'modal-simulacion-wrapper';
            document.body.appendChild(modal);
        }

        // Estructura interna del modal
        modal.innerHTML = `
            <div class="modal-contenido-glass">
                <div class="modal-cabecera">
                    <span class="modal-icono-exito">✦</span>
                    <h2>Simulación de Salto Iniciada</h2>
                </div>
                <div class="modal-cuerpo">
                    <p class="modal-introduccion">¡Felicidades <strong>${nombre}</strong>! El motor de distorsión cuántica ha procesado tu solicitud. Aquí están las coordenadas de tu vuelo:</p>
                    
                    <div class="modal-itinerario">
                        <div class="itinerario-item">
                            <span class="label">Tripulante</span>
                            <span class="valor">${nombre} (${email})</span>
                        </div>
                        <div class="itinerario-item">
                            <span class="label">Ruta Orbital</span>
                            <span class="valor">${origenTexto} ➔ ${destinoTexto}</span>
                        </div>
                        <div class="itinerario-item">
                            <span class="label">Lanzamiento</span>
                            <span class="valor">${fecha}</span>
                        </div>
                        <div class="itinerario-item">
                            <span class="label">Cabina</span>
                            <span class="valor">${cabinaTexto}</span>
                        </div>
                        <div class="itinerario-item">
                            <span class="label">Módulos Extra</span>
                            <span class="valor">${serviciosSeleccionados.length > 0 ? serviciosSeleccionados.join(', ') : 'Ninguno'}</span>
                        </div>
                    </div>
                    
                    <div class="modal-alerta-futura">
                        <p>⚠️ Recuerda presentarte en el muelle de embarque con 2 horas de anticipación sideral. Se requiere aclimatación a gravedad cero.</p>
                    </div>
                </div>
                <div class="modal-acciones">
                    <button class="boton boton-primario" id="btn-cerrar-modal">Cerrar Telemetría</button>
                </div>
            </div>
        `;

        // Mostrar modal agregando clase
        setTimeout(() => {
            modal.classList.add('visible');
        }, 50);

        // Evento para cerrar modal
        const btnCerrar = modal.querySelector('#btn-cerrar-modal');
        btnCerrar.addEventListener('click', () => {
            modal.classList.remove('visible');
            formularioReserva.reset();
        });
    });
}

// 7. INICIALIZACIÓN DE LA APLICACIÓN
document.addEventListener('DOMContentLoaded', () => {
    actualizarUI();
});
