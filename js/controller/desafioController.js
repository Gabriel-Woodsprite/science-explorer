// js/controller/desafioController.js
import { preguntas } from "../model/datos.js";
import { normalizar } from "../utils/utileria.js";

const TOTAL_PREGUNTAS = 10;

const estado = {
	preguntasSesion: [],
	indiceActual: 0,
	puntaje: 0,
	respondida: false,
};

let els = null;
let vinculado = false;

function resolverElementos() {
	const root = document.querySelector("#desafio");
	if (!root) return;

	const q = sel => root.querySelector(sel);

	els = {
		root,
		progresoNav: document.querySelector("#nav-progreso-desafio"),
		puntajeNav: document.querySelector("#nav-puntaje-desafio"),
		btnNuevoIntentoNav: document.querySelector("#nav-btn-nuevo-intento"),
		contenedor: q("#desafio-contenedor"),
		sinResultados: q("#desafio-sin-resultados"),
		btnNuevoIntento: q("#btn-nuevo-intento"),
	};
}

function barajar(lista) {
	const copia = [...lista];
	for (let i = copia.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copia[i], copia[j]] = [copia[j], copia[i]];
	}
	return copia;
}

function iniciarSesion() {
	estado.preguntasSesion = barajar(preguntas).slice(0, TOTAL_PREGUNTAS);
	estado.indiceActual = 0;
	estado.puntaje = 0;
	estado.respondida = false;
	render();
}

function actualizarNav() {
	if (els.progresoNav) {
		els.progresoNav.textContent = `${estado.indiceActual + 1}/${estado.preguntasSesion.length}`;
	}
	if (els.puntajeNav) {
		els.puntajeNav.textContent = `${estado.puntaje} pts`;
	}
}

function renderPregunta() {
	if (!els.contenedor) return;

	const pregunta = estado.preguntasSesion[estado.indiceActual];
	if (!pregunta) {
		renderFinal();
		return;
	}

	els.contenedor.replaceChildren();

	const art = document.createElement("article");
	art.className = "desafio-pregunta";

	const meta = document.createElement("p");
	meta.className = "desafio-meta";
	meta.textContent = `Pregunta ${estado.indiceActual + 1} de ${estado.preguntasSesion.length} · ${pregunta.area}`;

	const enunciado = document.createElement("h3");
	enunciado.className = "desafio-enunciado";
	enunciado.textContent = pregunta.enunciado;

	const opciones = document.createElement("div");
	opciones.className = "desafio-opciones";
	opciones.setAttribute("role", "group");
	opciones.setAttribute("aria-label", "Opciones de respuesta");

	pregunta.opciones.forEach((texto, idx) => {
		const btn = document.createElement("button");
		btn.type = "button";
		btn.className = "desafio-opcion";
		btn.dataset.indice = String(idx);
		btn.textContent = texto;
		opciones.appendChild(btn);
	});

	const feedback = document.createElement("p");
	feedback.className = "desafio-feedback";
	feedback.setAttribute("role", "status");
	feedback.hidden = true;

	const btnSiguiente = document.createElement("button");
	btnSiguiente.type = "button";
	btnSiguiente.className = "desafio-btn-siguiente";
	btnSiguiente.textContent =
		estado.indiceActual === estado.preguntasSesion.length - 1
			? "Ver resultado"
			: "Siguiente pregunta";
	btnSiguiente.hidden = true;

	art.append(meta, enunciado, opciones, feedback, btnSiguiente);
	els.contenedor.appendChild(art);

	// Delegación de clic en opciones
	opciones.addEventListener("click", e => {
		const btn = e.target.closest(".desafio-opcion");
		if (!btn || estado.respondida) return;
		responder(Number(btn.dataset.indice), opciones, feedback, btnSiguiente);
	});

	btnSiguiente.addEventListener("click", () => {
		estado.indiceActual += 1;
		estado.respondida = false;
		if (estado.indiceActual >= estado.preguntasSesion.length) {
			renderFinal();
		} else {
			renderPregunta();
			actualizarNav();
		}
	});

	actualizarNav();
}

function responder(indiceElegido, opcionesEl, feedbackEl, btnSiguienteEl) {
	const pregunta = estado.preguntasSesion[estado.indiceActual];
	if (!pregunta) return;

	estado.respondida = true;
	const esCorrecta = indiceElegido === pregunta.indiceCorrecto;
	if (esCorrecta) estado.puntaje += 1;

	// Marcar opciones
	opcionesEl.querySelectorAll(".desafio-opcion").forEach((btn, idx) => {
		btn.disabled = true;
		if (idx === pregunta.indiceCorrecto) {
			btn.classList.add("is-correcta");
		} else if (idx === indiceElegido && !esCorrecta) {
			btn.classList.add("is-incorrecta");
		}
	});

	feedbackEl.hidden = false;
	feedbackEl.textContent = esCorrecta
		? `Correcto. ${pregunta.explicacionBreve}`
		: `Incorrecto. La respuesta correcta es: ${pregunta.opciones[pregunta.indiceCorrecto]}. ${pregunta.explicacionBreve}`;
	feedbackEl.classList.toggle("is-correcta", esCorrecta);
	feedbackEl.classList.toggle("is-incorrecta", !esCorrecta);

	btnSiguienteEl.hidden = false;
	actualizarNav();
}

function renderFinal() {
	if (!els.contenedor) return;

	els.contenedor.replaceChildren();

	const art = document.createElement("article");
	art.className = "desafio-resultado";

	const titulo = document.createElement("h3");
	titulo.className = "desafio-resultado-titulo";
	titulo.textContent = "Desafío completado";

	const puntaje = document.createElement("p");
	puntaje.className = "desafio-resultado-puntaje";
	puntaje.textContent = `${estado.puntaje} de ${estado.preguntasSesion.length} respuestas correctas`;

	const btn = document.createElement("button");
	btn.type = "button";
	btn.className = "desafio-btn-reiniciar";
	btn.textContent = "Nuevo intento";
	btn.addEventListener("click", iniciarSesion);

	art.append(titulo, puntaje, btn);
	els.contenedor.appendChild(art);

	if (els.progresoNav) {
		els.progresoNav.textContent = `${estado.preguntasSesion.length}/${estado.preguntasSesion.length}`;
	}
	if (els.puntajeNav) {
		els.puntajeNav.textContent = `${estado.puntaje} pts`;
	}
}

function render() {
	if (!els) return;
	if (estado.preguntasSesion.length === 0) {
		iniciarSesion();
		return;
	}
	renderPregunta();
}

function vincularEventos() {
	if (vinculado) return;
	vinculado = true;

	if (els.btnNuevoIntento) {
		els.btnNuevoIntento.addEventListener("click", iniciarSesion);
	}
	if (els.btnNuevoIntentoNav) {
		els.btnNuevoIntentoNav.addEventListener("click", e => {
			e.preventDefault();
			iniciarSesion();
		});
	}
}

function init() {
	resolverElementos();
	if (!els?.contenedor) return;
	vincularEventos();
	iniciarSesion();
}

export { init as initDesafio, iniciarSesion as reiniciarDesafio };
