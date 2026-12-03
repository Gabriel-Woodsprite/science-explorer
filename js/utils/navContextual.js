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
let animandoPasoSeccion = false;

function obtenerContenedorScroll() {
    return document.querySelector("main") || document.scrollingElement || document.documentElement;
}

/*
    +-----------------------------------------------------------------------+
    |                     CONTROL DE ESTADO Y VISTA                         |
    +-----------------------------------------------------------------------+
*/
function bloquearScrollTemporalmente(ms = 750) {
    if (bloqueoScrollTimer) {
        clearTimeout(bloqueoScrollTimer);
    }
    bloqueoScrollTimer = setTimeout(() => {
        bloqueoScrollTimer = null;
        animandoPasoSeccion = false;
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

function desplazarAElemento(elemento, activarSeccionId = null) {
    const scroller = obtenerContenedorScroll();
    if (!elemento || !scroller) return;

    const scrollerRect = scroller.getBoundingClientRect();
    const elemRect = elemento.getBoundingClientRect();
    const destinoTop = scroller.scrollTop + (elemRect.top - scrollerRect.top);

    animandoPasoSeccion = true;
    bloquearScrollTemporalmente(760);

    if (activarSeccionId && METADATOS_SECCIONES[activarSeccionId]) {
        activarPanelSeccion(activarSeccionId, true);
    }

    scroller.scrollTo({
        top: Math.max(0, destinoTop),
        behavior: "smooth",
    });
}

function desplazarASeccion(seccionId) {
    const objetivo = document.getElementById(seccionId);
    if (!objetivo) return;
    desplazarAElemento(objetivo, seccionId);
}

/*
    +-----------------------------------------------------------------------+
    |                  SINCRONIZACIÓN Y ACCIONES RÁPIDAS                    |
    +-----------------------------------------------------------------------+
*/
function vincularBotonAlternarVista() {
    const btnAlternar = document.getElementById("nav-btn-alternar-vista");
    if (!btnAlternar) return;

    btnAlternar.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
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
    const enlacesSeccion = document.querySelectorAll(
        "[data-nav-seccion], .contexto-link[href^='#']"
    );

    enlacesSeccion.forEach((enlace) => {
        enlace.addEventListener("click", (e) => {
            const seccionId =
                enlace.dataset.navSeccion ||
                (enlace.getAttribute("href") || "").replace(/^#/, "");

            if (seccionId && METADATOS_SECCIONES[seccionId]) {
                e.preventDefault();
                desplazarASeccion(seccionId);
            }

            if (menuCheckbox && menuCheckbox.checked) {
                menuCheckbox.checked = false;
            }
        });
    });

    const btnOtroDestacado = document.getElementById("nav-btn-otro-destacado");
    if (btnOtroDestacado) {
        btnOtroDestacado.addEventListener("click", (e) => {
            e.preventDefault();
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
        btnNuevoIntento.addEventListener("click", (e) => {
            e.preventDefault();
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
        btnBorrarBitacora.addEventListener("click", (e) => {
            e.preventDefault();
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
    |         AVANCE COMPLETO POR GESTO DE SCROLL Y DETECCIÓN ACTIVA        |
    +-----------------------------------------------------------------------+
*/
function configurarGestoSeccionCompleta() {
    const scroller = obtenerContenedorScroll();
    if (!scroller) return;

    const secciones = () => Array.from(document.querySelectorAll("main > section.seccion-bloque[id]"));
    const footer = () => document.querySelector("main > footer.site-footer");

    function obtenerIndiceSeccionActual() {
        const lista = secciones();
        if (!lista.length) return 0;

        const scrollerRect = scroller.getBoundingClientRect();
        let mejorIndice = 0;
        let menorDistancia = Infinity;

        lista.forEach((sec, idx) => {
            const rect = sec.getBoundingClientRect();
            const distancia = Math.abs(rect.top - scrollerRect.top);
            if (distancia < menorDistancia) {
                menorDistancia = distancia;
                mejorIndice = idx;
            }
        });

        return mejorIndice;
    }

    function avanzarPorDireccion(direccion) {
        if (animandoPasoSeccion || bloqueoScrollTimer) return;

        const lista = secciones();
        if (!lista.length) return;

        const idxActual = obtenerIndiceSeccionActual();
        const secActual = lista[idxActual];
        const scrollerRect = scroller.getBoundingClientRect();
        const rectActual = secActual.getBoundingClientRect();
        const alturaVisible = scroller.clientHeight || window.innerHeight;

        // Si una sección supera el alto visible y el usuario está desplazándose dentro de ella
        if (direccion > 0 && rectActual.bottom > alturaVisible + 24) {
            const siguienteTop = scroller.scrollTop + Math.min(rectActual.bottom - scrollerRect.top, alturaVisible);
            animandoPasoSeccion = true;
            bloquearScrollTemporalmente(720);
            scroller.scrollTo({ top: siguienteTop, behavior: "smooth" });
            return;
        }

        if (direccion < 0 && rectActual.top < scrollerRect.top - 24) {
            const anteriorTop = Math.max(
                scroller.scrollTop - alturaVisible,
                scroller.scrollTop + (rectActual.top - scrollerRect.top)
            );
            animandoPasoSeccion = true;
            bloquearScrollTemporalmente(720);
            scroller.scrollTo({ top: anteriorTop, behavior: "smooth" });
            return;
        }

        if (direccion > 0) {
            if (idxActual < lista.length - 1) {
                const siguienteSec = lista[idxActual + 1];
                desplazarAElemento(siguienteSec, siguienteSec.id);
            } else {
                const foot = footer();
                if (foot) {
                    desplazarAElemento(foot, null);
                }
            }
        } else if (direccion < 0) {
            const foot = footer();
            const estaEnFooter = foot && foot.getBoundingClientRect().top < scrollerRect.top + 40;
            if (estaEnFooter) {
                const ultimaSec = lista[lista.length - 1];
                desplazarAElemento(ultimaSec, ultimaSec.id);
            } else if (idxActual > 0) {
                const prevSec = lista[idxActual - 1];
                desplazarAElemento(prevSec, prevSec.id);
            }
        }
    }

    scroller.addEventListener(
        "wheel",
        (e) => {
            if (e.ctrlKey || Math.abs(e.deltaY) < 12) return;
            if (e.target && e.target.closest("dialog, select, textarea, .movil-sheet")) {
                return;
            }
            e.preventDefault();
            avanzarPorDireccion(e.deltaY > 0 ? 1 : -1);
        },
        { passive: false }
    );

    let touchInicioY = null;
    scroller.addEventListener(
        "touchstart",
        (e) => {
            if (e.touches && e.touches.length === 1) {
                touchInicioY = e.touches[0].clientY;
            }
        },
        { passive: true }
    );

    scroller.addEventListener(
        "touchend",
        (e) => {
            if (touchInicioY === null || !e.changedTouches || !e.changedTouches.length) return;
            const deltaY = touchInicioY - e.changedTouches[0].clientY;
            touchInicioY = null;
            if (Math.abs(deltaY) < 42) return;
            avanzarPorDireccion(deltaY > 0 ? 1 : -1);
        },
        { passive: true }
    );
}

function actualizarSeccionPorScroll() {
    if (bloqueoScrollTimer || animandoPasoSeccion) return;

    const secciones = Array.from(document.querySelectorAll("main > section[id]"));
    const scroller = obtenerContenedorScroll();
    if (!secciones.length || !scroller) return;

    const scrollerRect = scroller.getBoundingClientRect();
    const scrollTopActual = scroller.scrollTop;
    const alturaVisible = scroller.clientHeight || window.innerHeight;
    const alturaTotal = scroller.scrollHeight;
    const lineaActivacion = scrollerRect.top + Math.min(200, alturaVisible * 0.28);

    if (scrollTopActual < 70) {
        if (secciones[0].id !== seccionActualId) {
            activarPanelSeccion(secciones[0].id, true);
        }
        return;
    }

    const cercaDelFondo = scrollTopActual + alturaVisible >= alturaTotal - 6;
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
    const scroller = obtenerContenedorScroll();
    let framePendiente = null;

    const programarActualizacion = () => {
        if (framePendiente !== null) return;
        framePendiente = window.requestAnimationFrame(() => {
            framePendiente = null;
            actualizarSeccionPorScroll();
        });
    };

    if (scroller) {
        scroller.addEventListener("scroll", programarActualizacion, { passive: true });
    }
    window.addEventListener("scroll", programarActualizacion, { passive: true });
    window.addEventListener("resize", programarActualizacion, { passive: true });

    if (scroller && "ResizeObserver" in window) {
        const resizeObs = new ResizeObserver(programarActualizacion);
        resizeObs.observe(scroller);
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
        configurarGestoSeccionCompleta();
        observarSeccionesEnScroll();
        vincularSheetMovil();

        window.addEventListener("hashchange", () => {
            const actual = window.location.hash.replace("#", "");
            if (METADATOS_SECCIONES[actual]) {
                desplazarASeccion(actual);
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