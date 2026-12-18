// js/app.js
import { initInicio } from "./controller/inicioController.js";
import { buscadorBiblioteca } from "./controller/bibliotecaController.js";
import { buscadorCientificos } from "./controller/cientificosController.js";
import { initBitacora } from "./controller/bitacoraController.js";
import { initDetalle } from "./controller/detalleController.js";
import { initNavContextual } from "./utils/navContextual.js";
import { initSplitText } from "./utils/splitText.js";
import { buscadorCronologia } from "./controller/cronologiaController.js";
import { initLaboratorio } from "./controller/laboratorioController.js";
import { initDesafio } from "./controller/desafioController.js";

function iniciarApp() {
	// dentro de iniciarApp(), al inicio (antes de los demás para que los contadores
	// estén listos cuando el usuario navegue):
	try {
		initInicio();
	} catch (err) {
		console.error("Error en initInicio():", err);
	}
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
		buscadorCronologia();
	} catch (err) {
		console.error("Error en buscador cronología", err);
	}

	// dentro de iniciarApp():
	try {
		initLaboratorio();
	} catch (err) {
		console.error("Error en initLaboratorio():", err);
	}

	// dentro de iniciarApp():
	try {
		initDesafio();
	} catch (err) {
		console.error("Error en initDesafio():", err);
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
