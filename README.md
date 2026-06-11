# CosmoVanguardia ✦ Turismo Espacial e Interestelar

¡Bienvenido a **CosmoVanguardia**! Este proyecto es un sitio web estático premium para una agencia futurista de turismo espacial y reserva de expediciones interestelares. El sitio ha sido desarrollado utilizando estándares modernos de **HTML5 semántico**, **CSS3 avanzado con Flexbox** y una arquitectura de diseño basada en la estética *Glassmorphism* (efecto de vidrio esmerilado) con detalles neón.

Este repositorio ha sido gestionado con el sistema de control de versiones **Git**, utilizando un flujo de trabajo ramificado para demostrar la evolución del desarrollo y la fusión ordenada de características.

---

## 🚀 Descripción del Proyecto

**CosmoVanguardia** simula una plataforma del siglo XXII que ofrece a viajeros intrépidos la posibilidad de reservar vuelos a destinos cósmicos exóticos. El diseño está pensado en modo oscuro para sumergir al usuario en el espacio profundo.

### Características Principales:
1.  **Navegación Fija Glassmorphic**: Un menú superior responsivo alineado con Flexbox que cuenta con un efecto de vidrio esmerilado translúcido (`backdrop-filter`) y micro-animaciones dinámicas al pasar el cursor (hover).
2.  **Sección Hero de Alto Impacto**: Un encabezado inmersivo con tipografía futurista premium (`Space Grotesk`), una descripción persuasiva y un componente visual flotante que simula una nave espacial en órbita.
3.  **Catálogo de Destinos Interplanetarios**: Tres tarjetas estilizadas construidas íntegramente con Flexbox que exhiben destinos exóticos (*Marte*, *Europa* y la *Nebulosa de Orión*), cada una con imágenes de alta resolución, descripciones atractivas, especificaciones técnicas y precios. Las tarjetas se elevan e iluminan dinámicamente en hover.
4.  **Flota de Vanguardia**: Sección informativa que detalla la ingeniería futurista y estadísticas de seguridad interestelar de las naves.
5.  **Simulador de Salto (Formulario Interactivo)**: Un formulario de postulación a vuelo avanzado y responsivo, preparado para la interactividad del usuario. Incluye:
    *   Campos de texto y correo con validación HTML5 activa.
    *   Listas desplegables estilizadas para puertos de embarque y destinos.
    *   Campos exclusivos de selección múltiple (Checkboxes) y selección única (Radios) totalmente personalizados con CSS3.
    *   Focos interactivos con halos de luz neón de color cian y magenta al seleccionar los campos.
6.  **Pie de Página Semántico (Footer)**: Secciones ordenadas con redes sociales simuladas, enlaces de navegación adicionales, soporte lunar y créditos de la evaluación.

---

## 📂 Estructura de Carpetas

A continuación se muestra la estructura limpia y ordenada del proyecto:

```text
Evaluacion Front End/
├── assets/                    # Recursos visuales de alta calidad generados por IA
│   ├── dest_europa.png        # Imagen destino: Luna Europa (Océano Subsuperficial)
│   ├── dest_mars.png          # Imagen destino: Marte (Domos de Olympus)
│   ├── dest_orion.png         # Imagen destino: Nebulosa de Orión (Vivero Estelar)
│   └── hero_space.png         # Imagen de presentación (Hero): Nave interestelar
├── js/                        # Código de lógica interactiva y manipulación del DOM
│   └── main.js                # Archivo JavaScript principal (filtrado, favoritos y simulación)
├── index.html                 # Código de estructura principal (HTML5 semántico)
├── styles.css                 # Hoja de estilos externa (CSS3, Flexbox y Animaciones)
└── README.md                  # Documentación del proyecto (este archivo)
```

---

## 🤖 Registro de Prompts Utilizados

Durante el desarrollo de este proyecto se empleó inteligencia artificial para agilizar la maquetación y potenciar la calidad visual. A continuación se detallan de forma individual y clara los prompts utilizados y la explicación de su propósito:

### 1. Maquetación HTML5 Semántica
*   **Prompt**:
    ```text
    Genera el código HTML5 semántico de una página de turismo interestelar con navegación, catálogo con tarjetas de destinos, sección de flota y formulario de reserva interactivo.
    ```
*   **Explicación**: Se utilizó este prompt para obtener una estructura HTML5 base muy limpia que implementara de forma nativa los contenedores semánticos requeridos (`header`, `nav`, `main`, `section`, `article`, `footer`). Esto sirvió para agilizar la colocación de etiquetas y asegurar que el formulario de reservas contara con la variedad correcta de controles (inputs de texto, correo, selector select, radios de opción única, checkboxes de opción múltiple y textarea).

### 2. Generación de Recursos Visuales (IA de Imagen)
Para evitar el uso de marcadores de posición (*placeholders*) genéricos y elevar el nivel estético, se generaron imágenes fotorrealistas con la IA de imagen bajo los siguientes prompts:

*   **Prompt para Hero Image (`hero_space.png`)**:
    ```text
    A sleek, highly detailed, futuristic spaceship cruising through a vibrant glowing nebula in deep space, digital art, cinematic lighting, photorealistic, 16:9 ratio, ultra high definition.
    ```
    *   *Propósito*: Crear una imagen de gran escala para el banner principal del sitio, representando una nave interestelar real y transmitiendo inmediatamente la temática de turismo espacial de lujo.
*   **Prompt para Destino Marte (`dest_mars.png`)**:
    ```text
    Futuristic scientific colony with geodesic glass domes on the red sand dunes of Mars under a starry night, cinematic lighting, photorealistic, digital art, 16:9 ratio.
    ```
    *   *Propósito*: Representar de forma fotorrealista y atractiva la base científica "Domos de Olympus" en Marte, sirviendo como la portada de la primera tarjeta de destinos.
*   **Prompt para Destino Europa (`dest_europa.png`)**:
    ```text
    An underwater exploration submarine with glowing lights under the thick ice layer of Jupiter's moon Europa, looking up at Jupiter visible through the transparent ice, photorealistic digital art.
    ```
    *   *Propósito*: Crear un recurso de gran belleza que represente la luna helada de Europa y la exploración submarina de su océano, ilustrando la segunda tarjeta de destinos.
*   **Prompt para Destino Orión (`dest_orion.png`)**:
    ```text
    A high-tech space observation station floating in front of a majestic, colorful glowing stellar nursery in the Orion Nebula, purple and magenta gases, photorealistic digital art.
    ```
    *   *Propósito*: Aportar una imagen de espacio profundo llena de color neón (magenta y morado) que complemente de forma perfecta la paleta cromática del sitio en la tercera tarjeta de destinos.

### 3. Desarrollo de Estilos CSS3 y Flexbox
*   **Prompt**:
    ```text
    Crea una hoja de estilos CSS3 moderna en modo oscuro, con variables de diseño, glassmorphism, flexbox para alinear menús y tarjetas, y efectos de iluminación neón en botones y campos de formulario.
    ```
*   **Explicación**: Este prompt se utilizó para consolidar las variables de CSS3 (Design Tokens), configurar las fuentes premium (`Space Grotesk` y `Outfit`), y estructurar los Flexbox de modo que fueran adaptables a cualquier dispositivo (responsivos). Asimismo, facilitó las reglas de diseño para la estética *Glassmorphism* (paneles semitransparentes con bordes claros y desenfoque de fondo) y personalizó las casillas de verificación (checkboxes y radios) para lograr un acabado futurista de alta calidad.

### 4. Desarrollo de Interactividad con JavaScript Puro
*   **Prompt**:
    ```text
    Genera un archivo main.js en JavaScript puro que use variables let y const, estructuras de control if y ciclos (forEach, filter), arreglos y objetos, funciones personalizadas y funciones flecha, manipulación del DOM (querySelector, addEventListener e inyección HTML dinámico con innerHTML) para implementar: 1. Un sistema de favoritos persistente usando localStorage, 2. Búsqueda y filtrado dinámico de destinos en tiempo real, 3. Un modal interactivo para mostrar la telemetría y confirmación del formulario de simulación de vuelo al hacer submit sin recargar la página.
    ```
*   **Explicación**: Este prompt se utilizó para definir la lógica e interactividad dinámicas que conectan el catálogo de destinos con la barra de búsqueda y categorías, gestionando además la persistencia en el navegador local y la retroalimentación visual avanzada tras el envío del formulario.

---

## 🛠️ Control de Versiones (Git)

El proyecto cumple estrictamente con el requerimiento de gestión mediante ramas de Git. Se estructuró de la siguiente forma:

1.  **`main`**: Rama de producción y entrega final.
2.  **`develop`**: Rama integradora de desarrollo estable.
3.  **`feature/estructura`**: Rama dedicada a la maquetación HTML5 y contenido textual básico.
4.  **`feature/estilos`**: Rama enfocada en el diseño CSS, Flexbox, recursos de imágenes IA y responsividad.

### Evidencia de Commits y Merges:
El desarrollo se realizó de manera secuencial y progresiva:
*   Se inició en `feature/estructura` donde se maquetó `index.html`. Se realizó un commit descriptivo y se fusionó en `develop` usando el flag `--no-ff` para forzar un commit de fusión visible en el historial.
*   Posteriormente, en `feature/estilos`, se sincronizó con `develop`, se creó `styles.css` con el diseño completo y se copiaron las imágenes fotorrealistas de IA. Se guardó el commit y se integró de forma limpia en `develop` usando `--no-ff`.
*   Finalmente, en `develop` se creó este `README.md` y se realizaron las pruebas finales, concluyendo con el merge integrador definitivo hacia `main`.

Puedes inspeccionar el historial y el grafo de fusiones ejecutando en tu terminal:
```bash
git log --graph --oneline --all
```

---

## 🧪 Validación y Correcciones Realizadas

Para asegurar el correcto funcionamiento, compatibilidad y cumplimiento de los requerimientos de la evaluación, se llevaron a cabo las siguientes comprobaciones y ajustes:

1. **Chequeo de Sintaxis de JavaScript**:
   - Se ejecutó el análisis estático de sintaxis con Node.js (`node -c js/main.js`) para garantizar que no existieran errores sintácticos u omisiones en el archivo [main.js](file:///c:/Users/Leica/Desktop/Evaluacion%20Front%20End/js/main.js).
2. **Validación del DOM e Identificadores**:
   - Se ajustó el archivo [index.html](file:///c:/Users/Leica/Desktop/Evaluacion%20Front%20End/index.html) reemplazando el marcado estático de destinos por el contenedor dinámico `#contenedor-destinos`, asegurando que el script estuviera enlazado correctamente con el atributo `defer` para cargarse una vez que el DOM estuviese listo.
3. **Prueba de Persistencia de Favoritos**:
   - Se probó el almacenamiento local mediante `localStorage`. Al refrescar la página, el estado de los destinos favoritos se recupera y se dibuja correctamente en las tarjetas correspondientes.
4. **Prueba de Filtros y Búsqueda Cruzados**:
   - Se validó que la barra de búsqueda y los botones de categorías funcionaran en conjunto (por ejemplo, buscar "Domos" mientras la categoría "Planeta Rojo" está activa).
5. **Simulación de Vuelo (Formulario)**:
   - Se verificó que al presionar el botón de envío se previniera la recarga por defecto (`e.preventDefault()`), se extrajeran los valores seleccionados (incluyendo checkboxes y radios dinámicos) y se desplegara una ventana flotante modal futurista con efecto Glassmorphism que detalla la telemetría del viaje.

---

## 💻 Visualización Local

Para desplegar y visualizar la plataforma localmente:
1.  Clona el repositorio desde GitHub o descomprime el proyecto en tu máquina.
2.  Abre el archivo `index.html` en tu navegador web preferido (Google Chrome, Microsoft Edge, Mozilla Firefox o Safari).
3.  Opcionalmente, puedes utilizar extensiones de servidor local como **Live Server** en VS Code para experimentar la carga instantánea de cambios.
