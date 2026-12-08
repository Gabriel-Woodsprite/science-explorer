# SCIENCE EXPLORER

_Del problema al descubrimiento_ — Aplicación web interactiva dedicada a la exploración de la ciencia, la computación y la inteligencia artificial.

---

## Estructura del proyecto

```text
science-explorer/
├── css/
│   ├── base.css
│   ├── descubrimientos.css
│   ├── estilos.css
│   ├── navegacion.css
│   ├── secciones.css
│   └── variables.css
├── js/
│   ├── controller/
│   │   ├── bibliotecaController.js
│   │   ├── bitacoraController.js
│   │   ├── cientificosController.js
│   │   ├── datosController.js
│   │   └── detalleController.js
│   ├── model/
│   │   └── datos.js
│   ├── utils/
│   │   ├── navContextual.js
│   │   ├── splitText.js
│   │   └── utileria.js
│   ├── app.js
│   ├── bitacora.js
│   ├── desafio.js
│   └── laboratorio.js
├── src/
│   ├── img/
│   └── logo/
│       ├── mega_logo.svg
│       └── mini_logo.svg
├── fuentes.md
├── index.html
└── README.md
```

---

## Secciones y funcionalidades

| Sección                           | Ancla              | Qué ofrece                                                                                                            |
| --------------------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| **Inicio**                        | `#inicio`          | Presentación del proyecto, accesos directos, contadores dinámicos y descubrimiento destacado.                         |
| **Biblioteca de descubrimientos** | `#descubrimientos` | Exploración, búsqueda, filtrado, ordenamiento y paginación de 30 fichas científicas con vista de detalle y favoritos. |
| **Grandes científicos**           | `#cientificos`     | Biografías y aportes clave de figuras relevantes en la ciencia y la computación.                                      |
| **Laboratorio interactivo**       | `#laboratorio`     | Tres simulaciones educativas para experimentar y comprender fenómenos científicos.                                    |
| **Línea del tiempo**              | `#cronologia`      | Recorrido cronológico por hitos e hitos históricos de la ciencia.                                                     |
| **Desafío científico**            | `#desafio`         | Cuestionario interactivo con evaluación y calificación.                                                               |
| **Mi bitácora científica**        | `#bitacora`        | Gestión de descubrimientos favoritos y notas personales.                                                              |

---

## Arquitectura visual y técnica

- **CSS modular con punto de entrada único:** `css/estilos.css` centraliza mediante `@import` las variables de diseño (`variables.css`), la base y tipografía (`base.css`), el encabezado y la navegación contextual (`navegacion.css`), las escenas y el pie de página (`secciones.css`) y las tarjetas/paginación (`descubrimientos.css`), respetando `prefers-reduced-motion`.
- **Arquitectura JavaScript por responsabilidades:** separa los datos (`js/model/datos.js`), la lógica de vista/control (`js/controller/`), utilerías de interfaz y animación (`js/utils/`) y los módulos de cada sección (`app.js`, `biblioteca.js`, `laboratorio.js`, `desafio.js`, `bitacora.js`).
- **Referencias y fuentes:** consulta `fuentes.md` para revisar las fuentes verificadas y fechas de consulta asociadas al contenido del proyecto.

---

## Ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/Gabriel-Woodsprite/science-explorer.git
```

### 2. Entrar a la carpeta del proyecto

```bash
cd science-explorer
```

### 3. Abrir en el navegador

Abre `index.html` directamente en tu navegador web o inicia el proyecto con la extensión **Live Server** en Visual Studio Code para previsualizarlo con recarga automática.

---

## Autores

- **Ángel Gabriel Gutiérrez Padilla**
- **Emmanuel Cardoza Esquivel**
