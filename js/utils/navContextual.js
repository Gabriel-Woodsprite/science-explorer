/*
    +-----------------------------------------------------------------------+
    |                  NAV CONTEXTUAL DINÁMICO (ESTILO MACOS)               |
    +-----------------------------------------------------------------------+
*/

const METADATOS_SECCIONES = {
    inicio: {
        etiqueta: "01 — Praesentatio",
        titulo: "Inicio",
    },
    descubrimientos: {
        etiqueta: "02 — Archivum",
        titulo: "Biblioteca de descubrimientos",
    },
    cientificos: {
        etiqueta: "03 — Biographiae",
        titulo: "Grandes científicos",
    },
    laboratorio: {
        etiqueta: "04 — Simulationes",
        titulo: "Laboratorio interactivo",
    },
    cronologia: {
        etiqueta: "05 — Monumenta",
        titulo: "Línea del tiempo",
    },
    desafio: {
        etiqueta: "06 — Quaestio",
        titulo: "Desafío científico",
    },
    bitacora: {
        etiqueta: "07 — Commentarii",
        titulo: "Mi bitácora científica",
    },
};

let seccionActualId = "inicio";
let mostrandoMenuSecciones = false;
let bloqueoScrollTimer = null;

/*
    +-----------------------------------------------------------------------+
    |                     CONTROL DE ESTADO Y VISTA                         |
    +-----------------------------------------------------------------------+
*/
function bloquearScrollTemporalmente(ms = 700) {
    if (bloqueoScrollTimer) {
        clearTimeout(bloqueoScrollTimer);
    }
    bloqueoScrollTimer = setTimeout(() => {
        bloqueoScrollTimer = null;
    }, ms);
}

function renderizarVistaContextual() {
    const esInicio = seccionActualId === "inicio";
    const header = document.querySelector(".site-header");
    const btnAlternar = document.getElementById("nav-btn-alternar-vista");
    const menuSeccionesEl = document.getElementById("contexto-secciones-menu");
    const paneles = document.querySelectorAll("[data-panel-seccion]");

    if (esInicio) {
        mostrandoMenuSecciones = false;
    }

    if (header) {
        header.classList.toggle("has-contexto-activo", !esInicio);
        header.classList.toggle(
            "modo-menu-secciones",
            !esInicio && mostrandoMenuSecciones
        );
    }

    if (btnAlternar) {
        btnAlternar.hidden = esInicio;
        btnAlternar.textContent = mostrandoMenuSecciones ? "Herramientas" : "Menú";
        btnAlternar.setAttribute("aria-pressed", String(mostrandoMenuSecciones));
    }

    if (menuSeccionesEl) {
        menuSeccionesEl.hidden = esInicio || !mostrandoMenuSecciones;
    }

    paneles.forEach((panel) => {
        const esPanelSeccion = panel.dataset.panelSeccion === seccionActualId;
        if (esInicio) {
            panel.hidden = true;
        } else {
            panel.hidden = mostrandoMenuSecciones || !esPanelSeccion;
        }
    });
}

function activarPanelSeccion(seccionId, resetearMenu = true) {
    const idValido = METADATOS_SECCIONES[seccionId] ? seccionId : "inicio";
    seccionActualId = idValido;

    if (resetearMenu) {
        mostrandoMenuSecciones = false;
    }

    const info = METADATOS_SECCIONES[idValido];
    const header = document.querySelector(".site-header");
    const etiquetaEl = document.getElementById("contexto-seccion-actual");
    const enlacesNav = document.querySelectorAll("[data-nav-seccion]");

    if (header) {
        header.dataset.seccionActiva = idValido;
        header.classList.toggle("has-contexto-activo", idValido !== "inicio");
    }

    if (etiquetaEl) {
        etiquetaEl.textContent = info.etiqueta;
    }

    enlacesNav.forEach((enlace) => {
        const esActiva = enlace.dataset.navSeccion === idValido;
        enlace.classList.toggle("is-active", esActiva);
        if (esActiva) {
            enlace.setAttribute("aria-current", "page");
        } else {
            enlace.removeAttribute("aria-current");
        }
    });

    renderizarVistaContextual();
}

/*
    +-----------------------------------------------------------------------+
    |                  SINCRONIZACIÓN Y ACCIONES RÁPIDAS                    |
    +-----------------------------------------------------------------------+
*/
function vincularBotonAlternarVista() {
    const btnAlternar = document.getElementById("nav-btn-alternar-vista");
    if (!btnAlternar) return;

    btnAlternar.addEventListener("click", () => {
        if (seccionActualId === "inicio") return;
        mostrandoMenuSecciones = !mostrandoMenuSecciones;
        renderizarVistaContextual();
    });
}

function sincronizarConSeccionDescubrimientos() {
    const navBuscar = document.getElementById("nav-buscar-descubrimiento");
    const secBuscar = document.getElementById("buscar-descubrimiento");

    const navArea = document.getElementById("nav-filtro-area");
    const secArea = document.getElementById("filtro-area");

    const navTipo = document.getElementById("nav-filtro-tipo");
    const secTipo = document.getElementById("filtro-tipo");

    const navOrden = document.getElementById("nav-orden-descubrimientos");
    const secOrden = document.getElementById("orden-descubrimientos");

    const navContador = document.getElementById("nav-contador-descubrimientos");
    const secContador = document.getElementById("contador-resultados");

    function clonarOpciones(origen, destino) {
        if (!origen || !destino || destino.options.length > 1) return;
        Array.from(origen.options).forEach((opt) => {
            if (destino.querySelector(`option[value="${opt.value}"]`)) return;
            const nueva = document.createElement("option");
            nueva.value = opt.value;
            nueva.textContent = opt.textContent;
            destino.appendChild(nueva);
        });
    }

    function vincularInput(navEl, secEl, evento = "input") {
        if (!navEl || !secEl) return;
        navEl.addEventListener(evento, () => {
            secEl.value = navEl.value;
            secEl.dispatchEvent(new Event(evento, { bubbles: true }));
        });
        secEl.addEventListener(evento, () => {
            if (navEl.value !== secEl.value) {
                navEl.value = secEl.value;
            }
        });
    }

    vincularInput(navBuscar, secBuscar, "input");
    vincularInput(navArea, secArea, "change");
    vincularInput(navTipo, secTipo, "change");
    vincularInput(navOrden, secOrden, "change");

    if (secContador && navContador) {
        const observador = new MutationObserver(() => {
            navContador.textContent = secContador.textContent;
        });
        observador.observe(secContador, {
            childList: true,
            characterData: true,
            subtree: true,
        });
        if (secContador.textContent.trim()) {
            navContador.textContent = secContador.textContent;
        }
    }

    const intervaloOpciones = setInterval(() => {
        clonarOpciones(secArea, navArea);
        clonarOpciones(secTipo, navTipo);
        if (
            secArea &&
            secTipo &&
            secArea.options.length > 1 &&
            secTipo.options.length > 1
        ) {
            clearInterval(intervaloOpciones);
        }
    }, 300);
    setTimeout(() => clearInterval(intervaloOpciones), 5000);
}

function vincularAccionesRapidasNav() {
    const menuCheckbox = document.getElementById("menu-toggle");
    const enlacesNav = document.querySelectorAll("[data-nav-seccion]");

    enlacesNav.forEach((enlace) => {
        enlace.addEventListener("click", () => {
            const seccionId = enlace.dataset.navSeccion;
            if (seccionId) {
                bloquearScrollTemporalmente(700);
                activarPanelSeccion(seccionId, true);
            }
            if (menuCheckbox && menuCheckbox.checked) {
                menuCheckbox.checked = false;
            }
        });
    });

    const btnOtroDestacado = document.getElementById("nav-btn-otro-destacado");
    if (btnOtroDestacado) {
        btnOtroDestacado.addEventListener("click", () => {
            const secBtn =
                document.getElementById("btn-otro-destacado") ||
                document.querySelector("#inicio [data-accion='otro-destacado']");
            if (secBtn) {
                secBtn.click();
            }
        });
    }

    const btnNuevoIntento = document.getElementById("nav-btn-nuevo-intento");
    if (btnNuevoIntento) {
        btnNuevoIntento.addEventListener("click", () => {
            const secBtn =
                document.getElementById("btn-nuevo-intento") ||
                document.querySelector("#desafio [data-accion='nuevo-intento']");
            if (secBtn) {
                secBtn.click();
            }
        });
    }

    const btnBorrarBitacora = document.getElementById("nav-btn-borrar-bitacora");
    if (btnBorrarBitacora) {
        btnBorrarBitacora.addEventListener("click", () => {
            const secBtn =
                document.getElementById("btn-borrar-bitacora") ||
                document.querySelector("#bitacora [data-accion='borrar-bitacora']");
            if (secBtn) {
                secBtn.click();
            }
        });
    }
}

function observarSeccionesEnScroll() {
    const secciones = document.querySelectorAll("main > section[id]");
    if (!secciones.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
        (entradas) => {
            if (bloqueoScrollTimer) return;

            const visibles = entradas
                .filter((entrada) => entrada.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

            if (visibles.length > 0) {
                const nuevaSeccion = visibles[0].target.id;
                if (nuevaSeccion !== seccionActualId) {
                    activarPanelSeccion(nuevaSeccion, true);
                }
            }
        },
        {
            rootMargin: "-15% 0px -55% 0px",
            threshold: [0.1, 0.25, 0.5],
        }
    );

    secciones.forEach((sec) => observer.observe(sec));
}

/*
    +-----------------------------------------------------------------------+
    |                  HOJA INFERIOR (BOTTOM SHEET) MÓVIL                   |
    +-----------------------------------------------------------------------+
*/
function vincularSheetMovil() {
    const btnAbrir = document.getElementById("movil-btn-herramientas");
    const btnCerrar = document.getElementById("movil-sheet-cerrar");
    const sheet = document.getElementById("movil-sheet-herramientas");
    const backdrop = document.getElementById("movil-backdrop-herramientas");
    const cuerpoSheet = document.getElementById("movil-sheet-cuerpo");
    const controlesOriginales = document.getElementById("contexto-controles");
    const etiquetaSheet = document.getElementById("movil-sheet-etiqueta");

    if (!btnAbrir || !sheet || !cuerpoSheet || !controlesOriginales) return;

    let panelMovido = null;

    const devolverPanel = () => {
        if (panelMovido && controlesOriginales) {
            controlesOriginales.appendChild(panelMovido);
            panelMovido = null;
        }
    };

    const cerrarSheet = () => {
        sheet.hidden = true;
        if (backdrop) backdrop.hidden = true;
        btnAbrir.setAttribute("aria-expanded", "false");
        devolverPanel();
    };

    const abrirSheet = () => {
        devolverPanel();
        const panelActivo =
            controlesOriginales.querySelector(
                `[data-panel-seccion="${seccionActualId}"]`
            ) || controlesOriginales.querySelector("[data-panel-seccion='inicio']");

        const info =
            METADATOS_SECCIONES[seccionActualId] || METADATOS_SECCIONES.inicio;
        if (etiquetaSheet) etiquetaSheet.textContent = info.etiqueta;

        if (panelActivo) {
            panelActivo.hidden = false;
            cuerpoSheet.appendChild(panelActivo);
            panelMovido = panelActivo;
        }

        sheet.hidden = false;
        if (backdrop) backdrop.hidden = false;
        btnAbrir.setAttribute("aria-expanded", "true");
    };

    btnAbrir.addEventListener("click", () => {
        if (sheet.hidden) {
            abrirSheet();
        } else {
            cerrarSheet();
        }
    });

    if (btnCerrar) btnCerrar.addEventListener("click", cerrarSheet);
    if (backdrop) backdrop.addEventListener("click", cerrarSheet);

    cuerpoSheet.addEventListener("click", (e) => {
        if (e.target.closest("a")) {
            cerrarSheet();
        }
    });
}

/*
    +-----------------------------------------------------------------------+
    |                        INICIALIZACIÓN GENERAL                       |
    +-----------------------------------------------------------------------+
*/
function initNavContextual() {
    const arrancar = () => {
        const hashInicial = window.location.hash.replace("#", "");
        const seccionInicial = METADATOS_SECCIONES[hashInicial]
            ? hashInicial
            : "inicio";

        activarPanelSeccion(seccionInicial, true);
        vincularBotonAlternarVista();
        vincularAccionesRapidasNav();
        sincronizarConSeccionDescubrimientos();
        observarSeccionesEnScroll();
        vincularSheetMovil();

        window.addEventListener("hashchange", () => {
            const actual = window.location.hash.replace("#", "");
            if (METADATOS_SECCIONES[actual]) {
                bloquearScrollTemporalmente(700);
                activarPanelSeccion(actual, true);
            }
        });
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", arrancar);
    } else {
        arrancar();
    }
}

export { initNavContextual };