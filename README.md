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

Durante el desarrollo de este proyecto se empleó inteligencia artificial para la generación de la estructura, estilos, lógica y recursos visuales. A continuación, se detallan los prompts traducidos al español y separados según la evaluación correspondiente:

### 🌟 Evaluación Sumativa 1: Maquetación, Estilos y Recursos Visuales

#### 1. Estructura HTML5 Semántica
*   **Prompt**:
    ```text
    Genera el código HTML5 semántico de una página de turismo interestelar con navegación, catálogo con tarjetas de destinos, sección de flota y formulario de reserva interactivo.
    ```
*   **Explicación**: Utilizado para obtener el esqueleto semántico de la página (`header`, `nav`, `main`, `section`, `article`, `footer`) y todos los controles iniciales del formulario.

#### 2. Diseño de Estilos CSS3 y Flexbox
*   **Prompt**:
    ```text
    Crea una hoja de estilos CSS3 moderna en modo oscuro, con variables de diseño, glassmorphism, flexbox para alinear menús y tarjetas, y efectos de iluminación neón en botones y campos de formulario.
    ```
*   **Explicación**: Utilizado para establecer los tokens de diseño, tipografías premium, las clases Flexbox responsivas y el efecto de vidrio esmerilado translúcido con halos neón.

#### 3. Generación de Recursos Siderales (IA de Imagen)
Prompts utilizados para generar las ilustraciones iniciales (evitando el uso de placeholders genéricos):
*   **Imagen de Presentación (Hero - `hero_space.png`)**:
    *   *Prompt*: `Una nave espacial futurista, elegante y muy detallada, navegando a través de una nebulosa brillante y vibrante en el espacio profundo, arte digital, iluminación cinematográfica, fotorrealista, relación de aspecto 16:9, definición ultra alta.`
*   **Destino Marte (`dest_mars.png`)**:
    *   *Prompt*: `Colonia científica futurista con domos geodésicos de vidrio sobre las dunas de arena roja de Marte bajo una noche estrellada, iluminación cinematográfica, fotorrealista, arte digital, relación de aspecto 16:9.`
*   **Destino Europa (`dest_europa.png`)**:
    *   *Prompt*: `Un submarino de exploración submarina con luces brillantes bajo la gruesa capa de hielo de la luna Europa de Júpiter, mirando hacia arriba a Júpiter visible a través del hielo transparente, arte digital fotorrealista, relación de aspecto 16:9.`
*   **Destino Orión (`dest_orion.png`)**:
    *   *Prompt*: `Una estación de observación espacial de alta tecnología flotando frente a un majestuoso y colorido vivero estelar brillante en la Nebulosa de Orión, gases púrpuras y magenta, arte digital fotorrealista, relación de aspecto 16:9.`

---

### 🚀 Evaluación Sumativa 2: Interactividad, Filtros y Lógica Dinámica con JavaScript

#### 1. Desarrollo de Lógica Interactiva (JavaScript Puro)
*   **Prompt**:
    ```text
    Genera un archivo main.js en JavaScript puro que use variables let y const, estructuras de control if y ciclos (forEach, filter), arreglos y objetos, funciones personalizadas y funciones flecha, manipulación del DOM (querySelector, addEventListener e inyección HTML dinámico con innerHTML) para implementar: 1. Un sistema de favoritos persistente usando localStorage, 2. Búsqueda y filtrado dinámico de destinos en tiempo real, 3. Un modal interactivo para mostrar la telemetría y confirmación del formulario de simulación de vuelo al hacer submit sin recargar la página.
    ```
*   **Explicación**: Utilizado como guía para escribir la interactividad del buscador, botones de categoría, guardado persistente de favoritos y la confirmación mediante modal.

#### 2. Ampliación del Catálogo de Destinos (IA de Imagen)
Prompts en español utilizados para generar las ilustraciones de los 3 nuevos destinos adicionales:
*   **Destino Titán (`dest_titan.png`)**:
    *   *Prompt*: `Un puesto de avanzada científica futurista flotando sobre un lago de metano líquido de color naranja oscuro en la luna Titán de Saturno, Saturno visible en el cielo oscuro y brumoso, arte digital fotorrealista, iluminación cinematográfica, relación de aspecto 16:9.`
*   **Destino Kepler-186f (`dest_kepler.png`)**:
    *   *Prompt*: `Un majestuoso paisaje exoplanetario de Kepler-186f con plantas gigantes de follaje rojizo, soles gemelos poniéndose en el horizonte, domo de observación de alta tecnología, arte digital fotorrealista, iluminación cinematográfica, relación de aspecto 16:9.`
*   **Destino Ceres (`dest_ceres.png`)**:
    *   *Prompt*: `Una estación minera espacial masiva y futurista anclada dentro de un asteroide gris oscuro en el cinturón de asteroides, polvo brillante y sol distante, acoplamiento de nave espacial, arte digital fotorrealista, iluminación cinematográfica, relación de aspecto 16:9.`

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
