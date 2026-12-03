import { biblioteca } from "./biblioteca.js";
import { buscador } from "./controller/buscadorController.js";
import { renderFicha } from "./controller/datosController.js";
import { fichas } from "./model/datos.js";
import { initNavContextual } from "./utils/navContextual.js";
import { initSplitText } from "./utils/splitText.js";

function iniciarApp() {
    try {
        if (Array.isArray(fichas) && fichas.length > 0) {
            renderFicha(fichas);
        }
    } catch (err) {
        console.error("Error al renderizar fichas:", err);
    }

    try {
        if (typeof biblioteca === "function") {
            biblioteca();
        }
    } catch (err) {
        console.error("Error en biblioteca():", err);
    }

    try {
        if (typeof buscador === "function") {
            buscador();
        }
    } catch (err) {
        console.error("Error en buscador():", err);
    }

    try {
        if (typeof initNavContextual === "function") {
            initNavContextual();
        }
    } catch (err) {
        console.error("Error en initNavContextual:", err);
    }

    try {
        if (typeof initSplitText === "function") {
            initSplitText();
        }
    } catch (err) {
        console.error("Error en initSplitText:", err);
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarApp);
} else {
    iniciarApp();
}