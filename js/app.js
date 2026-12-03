// js/app.js
import { buscador } from "./controller/buscadorController.js";
import { initBitacora } from "./controller/bitacoraController.js";
import { initDetalle } from "./controller/detalleController.js";
import { initNavContextual } from "./utils/navContextual.js";
import { initSplitText } from "./utils/splitText.js";

function iniciarApp() {
	try {
		buscador();
	} catch (err) {
		console.error("Error en buscador():", err);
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
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", iniciarApp);
} else {
	iniciarApp();
}
