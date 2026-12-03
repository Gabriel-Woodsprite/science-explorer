/*
    +-----------------------------------------------------------------------+
    |                  SPLIT TEXT Y ESCENAS PERSISTENTES                    |
    +-----------------------------------------------------------------------+
*/

function obtenerContenedorScroll() {
    return document.querySelector("main") || null;
}

function dividirTextoEnCaracteres(elemento) {
    if (!elemento || elemento.dataset.splitListo === "true") return;

    const textoOriginal = (elemento.textContent || "").replace(/\s+/g, " ").trim();
    if (!textoOriginal) return;

    elemento.setAttribute("aria-label", textoOriginal);
    elemento.dataset.splitListo = "true";
    elemento.classList.add("split-text-objetivo");

    const fragmento = document.createDocumentFragment();
    const caracteres = Array.from(textoOriginal);
    const total = caracteres.length;

    caracteres.forEach((char, indice) => {
        const span = document.createElement("span");
        span.setAttribute("aria-hidden", "true");
        span.style.setProperty("--char-index", String(indice));
        span.style.setProperty(
            "--char-reversa-index",
            String(Math.max(0, total - 1 - indice))
        );

        if (char === " ") {
            span.className = "split-char split-char--espacio";
            span.innerHTML = "&nbsp;";
        } else {
            span.className = "split-char";
            span.textContent = char;
        }

        fragmento.appendChild(span);
    });

    elemento.textContent = "";
    elemento.appendChild(fragmento);
}

function configurarStaggerSeccion(seccion) {
    if (!seccion) return;

    const bloquesStagger = seccion.querySelectorAll(
        ".etiqueta-modulo, .etiqueta-categoria, .contenedor > p, .grid-modulos"
    );

    bloquesStagger.forEach((bloque, idx) => {
        const retraso = 90 + idx * 75;
        bloque.style.setProperty("--stagger-delay", `${retraso}ms`);
    });
}

function dispararSplitEnSeccion(seccion, direccion) {
    if (!seccion) return;

    const esSubida = direccion === "arriba";
    const yaActivaMismaDireccion =
        seccion.classList.contains("is-split-visible") &&
        seccion.classList.contains("is-split-reversa") === esSubida;

    seccion.classList.toggle("is-split-reversa", esSubida);
    seccion.classList.add("is-escena-activa");
    seccion.classList.remove("is-escena-saliente");

    if (yaActivaMismaDireccion) return;

    seccion.classList.remove("is-split-visible");
    window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
            if (seccion.classList.contains("is-escena-activa")) {
                seccion.classList.add("is-split-visible");
            }
        });
    });
}

function ocultarSplitEnSeccion(seccion, direccion) {
    if (!seccion) return;
    seccion.classList.remove("is-split-visible", "is-escena-activa");
    seccion.classList.toggle("is-split-reversa", direccion === "arriba");
    if (direccion === "abajo") {
        seccion.classList.add("is-escena-saliente");
    } else {
        seccion.classList.remove("is-escena-saliente");
    }
}

function obtenerSeccionActivaPorPosicion(secciones, scroller) {
    if (!secciones.length || !scroller) return null;

    const scrollerRect = scroller.getBoundingClientRect();
    const alturaVisible = scroller.clientHeight || window.innerHeight;
    const umbral = scrollerRect.top + alturaVisible * 0.45;

    let candidata = secciones[0];
    for (const sec of secciones) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= umbral && rect.bottom > scrollerRect.top + 40) {
            candidata = sec;
        }
    }
    return candidata;
}

function initSplitText() {
    const arrancar = () => {
        const secciones = Array.from(
            document.querySelectorAll("main > section.seccion-bloque")
        );
        if (!secciones.length) return;

        const scroller = obtenerContenedorScroll();
        let ultimoScrollTop = scroller ? scroller.scrollTop : 0;
        let direccionActual = "abajo";
        let timerVerificacion = null;

        secciones.forEach((seccion) => {
            configurarStaggerSeccion(seccion);
            const titulos = seccion.querySelectorAll("h2, .titulo-seccion");
            titulos.forEach(dividirTextoEnCaracteres);
        });

        const sincronizarSeccionVisible = (forzarDireccion = null) => {
            if (!scroller) return;
            if (forzarDireccion === "abajo" || forzarDireccion === "arriba") {
                direccionActual = forzarDireccion;
            }

            const activa = obtenerSeccionActivaPorPosicion(secciones, scroller);
            secciones.forEach((sec) => {
                if (sec === activa) {
                    dispararSplitEnSeccion(sec, direccionActual);
                } else if (sec.classList.contains("is-split-visible")) {
                    ocultarSplitEnSeccion(sec, direccionActual);
                }
            });
        };

        const programarVerificacionPostNavegacion = (forzarDireccion = null) => {
            if (forzarDireccion === "abajo" || forzarDireccion === "arriba") {
                direccionActual = forzarDireccion;
            }
            if (timerVerificacion) {
                clearTimeout(timerVerificacion);
            }
            timerVerificacion = setTimeout(() => {
                if (scroller) {
                    ultimoScrollTop = scroller.scrollTop;
                }
                sincronizarSeccionVisible(direccionActual);
            }, 420);
        };

        // Detecta navegación desde menú, enlaces o botones hacia cualquier sección
        document.addEventListener("click", (e) => {
            const enlace = e.target.closest(
                "a[href^='#'], [data-nav-seccion]"
            );
            if (!enlace || !scroller) return;

            const idDestino = (
                enlace.dataset.navSeccion ||
                enlace.getAttribute("href") ||
                ""
            ).replace(/^#/, "");

            if (!idDestino) return;
            const destinoEl = document.getElementById(idDestino);
            if (!destinoEl) return;

            const scrollerRect = scroller.getBoundingClientRect();
            const destinoRect = destinoEl.getBoundingClientRect();
            const destinoTopAbsoluto =
                scroller.scrollTop + (destinoRect.top - scrollerRect.top);

            if (destinoTopAbsoluto > scroller.scrollTop + 4) {
                direccionActual = "abajo";
            } else if (destinoTopAbsoluto < scroller.scrollTop - 4) {
                direccionActual = "arriba";
            }

            programarVerificacionPostNavegacion(direccionActual);
        });

        window.addEventListener("hashchange", () => {
            programarVerificacionPostNavegacion(direccionActual);
        });

        if (scroller) {
            scroller.addEventListener(
                "scroll",
                () => {
                    const actual = scroller.scrollTop;
                    if (actual > ultimoScrollTop + 2) {
                        direccionActual = "abajo";
                    } else if (actual < ultimoScrollTop - 2) {
                        direccionActual = "arriba";
                    }
                    ultimoScrollTop = actual;
                    programarVerificacionPostNavegacion(direccionActual);
                },
                { passive: true }
            );

            scroller.addEventListener(
                "scrollend",
                () => {
                    ultimoScrollTop = scroller.scrollTop;
                    sincronizarSeccionVisible(direccionActual);
                },
                { passive: true }
            );
        }

        const reduceMotion =
            window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (reduceMotion || !("IntersectionObserver" in window)) {
            secciones.forEach((sec) => {
                sec.classList.add("is-escena-activa", "is-split-visible");
            });
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const sec = entry.target;
                    if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
                        dispararSplitEnSeccion(sec, direccionActual);
                    } else if (!entry.isIntersecting) {
                        ocultarSplitEnSeccion(sec, direccionActual);
                    }
                });
            },
            {
                root: scroller,
                threshold: [0, 0.1, 0.25, 0.5],
            }
        );

        secciones.forEach((sec) => observer.observe(sec));

        // Activa la sección inicial visible al cargar
        sincronizarSeccionVisible("abajo");
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", arrancar);
    } else {
        arrancar();
    }
}

export { initSplitText };