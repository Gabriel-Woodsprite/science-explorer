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
        const textoAccion = mostrandoMenuSecciones
            ? "Volver a herramientas de la sección"
            : "Ver menú de secciones";
        btnAlternar.innerHTML = mostrandoMenuSecciones
            ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
            : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
        btnAlternar.title = textoAccion;
        btnAlternar.setAttribute("aria-label", textoAccion);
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

/*
    +-----------------------------------------------------------------------+
    |                  DETECCIÓN DE SECCIÓN POR SCROLL                      |
    +-----------------------------------------------------------------------+
*/
function actualizarSeccionPorScroll() {
    if (bloqueoScrollTimer) return;

    const secciones = Array.from(document.querySelectorAll("main > section[id]"));
    if (!secciones.length) return;

    const header = document.querySelector(".site-header");
    const altoHeader = header ? header.getBoundingClientRect().height : 68;
    const lineaActivacion = altoHeader + Math.min(180, window.innerHeight * 0.25);

    if (window.scrollY < 80) {
        if (secciones[0].id !== seccionActualId) {
            activarPanelSeccion(secciones[0].id, true);
        }
        return;
    }

    const cercaDelFondo =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
    if (cercaDelFondo) {
        const ultimaId = secciones[secciones.length - 1].id;
        if (ultimaId !== seccionActualId) {
            activarPanelSeccion(ultimaId, true);
        }
        return;
    }

    let seccionDetectada = secciones[0].id;
    for (const sec of secciones) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= lineaActivacion) {
            seccionDetectada = sec.id;
        } else {
            break;
        }
    }

    if (seccionDetectada !== seccionActualId) {
        activarPanelSeccion(seccionDetectada, true);
    }
}

function observarSeccionesEnScroll() {
    let framePendiente = null;

    const programarActualizacion = () => {
        if (framePendiente !== null) return;
        framePendiente = window.requestAnimationFrame(() => {
            framePendiente = null;
            actualizarSeccionPorScroll();
        });
    };

    window.addEventListener("scroll", programarActualizacion, { passive: true });
    window.addEventListener("resize", programarActualizacion, { passive: true });

    const mainEl = document.querySelector("main");
    if (mainEl && "ResizeObserver" in window) {
        const resizeObs = new ResizeObserver(programarActualizacion);
        resizeObs.observe(mainEl);
    }

    programarActualizacion();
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