// js/app.js
import { buscador } from "./controller/buscadorController.js";
import { initBitacora } from "./controller/bitacoraController.js";
import { initNavContextual } from "./utils/navContextual.js";
import { initSplitText } from "./utils/splitText.js";

function iniciarApp() {
	// 1) Buscador: pinta la primera página de fichas, puebla selects,
	//    conecta filtros y paginación. Debe ir PRIMERO porque crea las tarjetas.
	try {
		buscador();
	} catch (err) {
		console.error("Error en buscador():", err);
	}

	// 2) Bitácora: conecta delegación de favoritos sobre #contenedor-fichas,
	//    renderiza la sección 7 y sincroniza botones. Va DESPUÉS del buscador
	//    porque necesita que existan las tarjetas.
	try {
		initBitacora();
	} catch (err) {
		console.error("Error en initBitacora():", err);
	}

	// 3) Nav contextual (barra del header)
	try {
		initNavContextual();
	} catch (err) {
		console.error("Error en initNavContextual():", err);
	}

	// 4) Split text (animaciones de títulos). Va al final porque manipula
	//    el DOM de los h2 de cada sección.
	try {
		initSplitText();
	} catch (err) {
		console.error("Error en initSplitText():", err);
	}
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", iniciarApp);
} else {
	iniciarApp();
}
