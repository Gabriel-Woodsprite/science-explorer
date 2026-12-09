// js/app.js
import { buscadorBiblioteca } from "./controller/bibliotecaController.js";
import { buscadorCientificos } from "./controller/cientificosController.js";
import { initBitacora } from "./controller/bitacoraController.js";
import { initDetalle } from "./controller/detalleController.js";
import { initNavContextual } from "./utils/navContextual.js";
import { initSplitText } from "./utils/splitText.js";
import { initLineaTiempo } from "./controller/lineaController.js";

function iniciarApp() {
	try {
		buscadorBiblioteca();
	} catch (err) {
		console.error("Error en buscador():", err);
	}

	try {
		buscadorCientificos();
	} catch (err) {
		console.error("Error en buscador cientificos", err);
	}

	try {
		initBitacora();
	} catch (err) {
		console.error("Error en initBitacora():", err);
	}

	try {
		initDetalle();
	} catch (err) {
		console.error("Error en initDetalle():", err);
	}

	try {
		initNavContextual();
	} catch (err) {
		console.error("Error en initNavContextual():", err);
	}

	try {
		initSplitText();
	} catch (err) {
		console.error("Error en initSplitText():", err);
	}

	try {
		initLineaTiempo();
	} catch (err) {
		console.log("Error en initLineaTiempo()", err);
	}
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", iniciarApp);
} else {
	iniciarApp();
}
