// js/controller/desafioController.js
import { preguntas } from "../model/datos.js";

const TOTAL_PREGUNTAS = 10;
const CLAVES = ["A", "B", "C", "D", "E", "F"];
const NS = "http://www.w3.org/2000/svg";

const ICONOS = {
	pulso: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
	rayo: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>',
	trofeo:
		'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98-.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
	malla:
		'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
	teclado:
		'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01"/><path d="M10 8h.01"/><path d="M14 8h.01"/><path d="M18 8h.01"/><path d="M8 12h.01"/><path d="M12 12h.01"/><path d="M16 12h.01"/><path d="M7 16h10"/>',
	matraz:
		'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
	check: '<path d="M20 6 9 17l-5-5"/>',
	error: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
	flecha: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
	reiniciar:
		'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
};

const estado = {
	preguntasSesion: [],
	respuestas: [],
	indiceActual: 0,
	puntaje: 0,
	racha: 0,
	mejorRacha: 0,
	enResumen: false,
};

let els = null;
let vinculado = false;

function movimientoReducido() {
	return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function crearIcono(nombre, clase = "") {
	const svg = document.createElementNS(NS, "svg");
	svg.setAttribute("class", `desafio-icono ${clase}`.trim());
	svg.setAttribute("viewBox", "0 0 24 24");
	svg.setAttribute("aria-hidden", "true");
	svg.innerHTML = ICONOS[nombre] || "";
	return svg;
}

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
		reticula: q(".desafio-reticula"),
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
	const disponibles = Array.isArray(preguntas) ? preguntas : [];
	if (!disponibles.length) {
		if (els.sinResultados) els.sinResultados.hidden = false;
		if (els.contenedor) els.contenedor.replaceChildren();
		return;
	}

	if (els.sinResultados) els.sinResultados.hidden = true;

	estado.preguntasSesion = barajar(disponibles).slice(0, TOTAL_PREGUNTAS);
	estado.respuestas = Array(estado.preguntasSesion.length).fill(null);
	estado.indiceActual = 0;
	estado.puntaje = 0;
	estado.racha = 0;
	estado.mejorRacha = 0;
	estado.enResumen = false;
	render();
}

function actualizarNav() {
	const total = estado.preguntasSesion.length;
	const idxVisible = estado.enResumen
		? total
		: Math.min(estado.indiceActual + 1, total);

	if (els.progresoNav) {
		els.progresoNav.textContent = `${idxVisible}/${total}`;
	}
	if (els.puntajeNav) {
		els.puntajeNav.textContent = `${estado.puntaje} pts`;
	}
}

function construirRail() {
	const respondidas = estado.respuestas.filter(Boolean).length;
	const precision =
		respondidas > 0 ? Math.round((estado.puntaje / respondidas) * 100) : 0;

	const rail = document.createElement("aside");
	rail.className = "desafio-rail";
	rail.setAttribute("aria-label", "Telemetría de la sesión");

	const metricas = document.createElement("div");
	metricas.className = "desafio-metricas";

	const crearMetrica = (valor, label, icono) => {
		const box = document.createElement("div");
		box.className = "desafio-metrica";
		const v = document.createElement("span");
		v.className = "desafio-metrica-valor";
		v.textContent = String(valor);
		const l = document.createElement("span");
		l.className = "desafio-metrica-label";
		l.append(
			crearIcono(icono, "desafio-icono--sm"),
			document.createTextNode(label),
		);
		box.append(v, l);
		return box;
	};

	metricas.append(
		crearMetrica(`${precision}%`, "Precisión", "pulso"),
		crearMetrica(estado.racha, "Racha", "rayo"),
		crearMetrica(estado.mejorRacha, "Máx.", "trofeo"),
	);

	const mapaWrap = document.createElement("div");
	const mapaTitulo = document.createElement("p");
	mapaTitulo.className = "desafio-mapa-titulo";
	mapaTitulo.append(
		crearIcono("malla", "desafio-icono--sm"),
		document.createTextNode("Mapa de reactivos"),
	);

	const segmentos = document.createElement("div");
	segmentos.className = "desafio-segmentos";

	estado.preguntasSesion.forEach((_, idx) => {
		const btn = document.createElement("button");
		btn.type = "button";
		btn.className = "desafio-segmento";
		btn.textContent = String(idx + 1).padStart(2, "0");
		btn.setAttribute("aria-label", `Ir a pregunta ${idx + 1}`);

		const resp = estado.respuestas[idx];
		if (!estado.enResumen && idx === estado.indiceActual) {
			btn.classList.add("is-actual");
		}
		if (resp) {
			btn.classList.add(resp.correcta ? "is-acierto" : "is-error");
		}

		btn.addEventListener("click", () => {
			estado.enResumen = false;
			estado.indiceActual = idx;
			render();
		});
		segmentos.appendChild(btn);
	});

	mapaWrap.append(mapaTitulo, segmentos);

	const nota = document.createElement("p");
	nota.className = "desafio-rail-nota";
	nota.append(
		crearIcono("teclado", "desafio-icono--sm"),
		document.createTextNode("Atajos: 1–4 o A–D"),
	);

	rail.append(metricas, mapaWrap, nota);
	return rail;
}

function renderPregunta() {
	if (!els.contenedor) return;

	const pregunta = estado.preguntasSesion[estado.indiceActual];
	if (!pregunta) {
		renderFinal();
		return;
	}

	const total = estado.preguntasSesion.length;
	const respondidas = estado.respuestas.filter(Boolean).length;
	const avance = total > 0 ? Math.round((respondidas / total) * 100) : 0;
	const respuestaPrevia = estado.respuestas[estado.indiceActual];
	const respondida = Boolean(respuestaPrevia);

	els.contenedor.replaceChildren();

	const consola = document.createElement("div");
	consola.className = "desafio-consola";

	const art = document.createElement("article");
	art.className = "desafio-pregunta";
	art.style.setProperty("--avance", `${avance}%`);

	const progresoLinea = document.createElement("div");
	progresoLinea.className = "desafio-progreso-linea";
	const progresoFill = document.createElement("div");
	progresoFill.className = "desafio-progreso-fill";
	progresoLinea.appendChild(progresoFill);

	const cuerpo = document.createElement("div");
	cuerpo.className = "desafio-cuerpo-reactivo";

	const metaFila = document.createElement("div");
	metaFila.className = "desafio-meta-fila";

	const area = document.createElement("span");
	area.className = "desafio-area-pildora";
	area.append(
		crearIcono("matraz", "desafio-icono--sm"),
		document.createTextNode(pregunta.area),
	);
	metaFila.appendChild(area);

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
		btn.style.setProperty("--i", String(idx));
		btn.dataset.indice = String(idx);
		btn.disabled = respondida;

		const contenido = document.createElement("span");
		contenido.className = "desafio-opcion-contenido";

		const clave = document.createElement("span");
		clave.className = "desafio-opcion-clave";
		clave.textContent = CLAVES[idx] ?? String(idx + 1);

		const etiqueta = document.createElement("span");
		etiqueta.textContent = texto;

		contenido.append(clave, etiqueta);

		const estadoIcono = document.createElement("span");
		estadoIcono.className = "desafio-opcion-estado";

		if (respondida) {
			if (idx === pregunta.indiceCorrecto) {
				btn.classList.add("is-correcta");
				estadoIcono.appendChild(crearIcono("check", "desafio-icono--sm"));
			} else if (idx === respuestaPrevia.elegido && !respuestaPrevia.correcta) {
				btn.classList.add("is-incorrecta");
				estadoIcono.appendChild(crearIcono("error", "desafio-icono--sm"));
			}
		}

		btn.append(contenido, estadoIcono);
		opciones.appendChild(btn);
	});

	cuerpo.append(metaFila, enunciado, opciones);

	const pie = document.createElement("div");
	pie.className = "desafio-pie-reactivo";
	if (respondida) pie.classList.add("has-feedback");

	const feedback = document.createElement("p");
	feedback.className = "desafio-feedback";
	feedback.setAttribute("role", "status");

	if (respondida) {
		feedback.append(
			crearIcono(
				respuestaPrevia.correcta ? "check" : "error",
				"desafio-icono--sm",
			),
			document.createTextNode(
				respuestaPrevia.correcta
					? `Correcto. ${pregunta.explicacionBreve}`
					: `Incorrecto. Respuesta: ${pregunta.opciones[pregunta.indiceCorrecto]}. ${pregunta.explicacionBreve}`,
			),
		);
		feedback.classList.add(
			respuestaPrevia.correcta ? "is-correcta" : "is-incorrecta",
		);
	} else {
		feedback.hidden = true;
	}

	const todasRespondidas = estado.respuestas.every(Boolean);
	const btnSiguiente = document.createElement("button");
	btnSiguiente.type = "button";
	btnSiguiente.className = "desafio-btn-siguiente";
	btnSiguiente.append(
		document.createTextNode(
			estado.indiceActual === total - 1 || todasRespondidas
				? "Ver diagnóstico"
				: "Siguiente reactivo",
		),
		crearIcono("flecha", "desafio-icono--sm"),
	);
	btnSiguiente.hidden = !respondida;

	pie.append(feedback, btnSiguiente);
	art.append(progresoLinea, cuerpo, pie);
	consola.append(construirRail(), art);
	els.contenedor.appendChild(consola);

	opciones.addEventListener("click", e => {
		const btn = e.target.closest(".desafio-opcion");
		if (!btn || estado.respuestas[estado.indiceActual]) return;
		responder(Number(btn.dataset.indice));
	});

	btnSiguiente.addEventListener("click", () => {
		const siguientePendiente = estado.respuestas.findIndex(
			(r, i) => i > estado.indiceActual && !r,
		);
		if (siguientePendiente !== -1) {
			estado.indiceActual = siguientePendiente;
			render();
		} else if (estado.respuestas.every(Boolean)) {
			estado.enResumen = true;
			render();
		} else {
			estado.indiceActual =
				(estado.indiceActual + 1) % estado.preguntasSesion.length;
			render();
		}
	});

	actualizarNav();
}

function responder(indiceElegido) {
	const pregunta = estado.preguntasSesion[estado.indiceActual];
	if (!pregunta || estado.respuestas[estado.indiceActual]) return;

	const esCorrecta = indiceElegido === pregunta.indiceCorrecto;
	estado.respuestas[estado.indiceActual] = {
		elegido: indiceElegido,
		correcta: esCorrecta,
	};

	if (esCorrecta) {
		estado.puntaje += 1;
		estado.racha += 1;
		if (estado.racha > estado.mejorRacha) estado.mejorRacha = estado.racha;
	} else {
		estado.racha = 0;
	}

	render();
}

function renderFinal() {
	if (!els.contenedor) return;

	const total = estado.preguntasSesion.length;
	const precision = total > 0 ? Math.round((estado.puntaje / total) * 100) : 0;

	els.contenedor.replaceChildren();

	const art = document.createElement("article");
	art.className = "desafio-resultado";
	art.style.setProperty("--precision", `${precision}%`);

	const cab = document.createElement("div");
	cab.className = "desafio-resultado-cab";

	const titulo = document.createElement("h3");
	titulo.className = "desafio-resultado-titulo";
	titulo.append(
		crearIcono("trofeo"),
		document.createTextNode("Diagnóstico completado"),
	);

	const puntaje = document.createElement("p");
	puntaje.className = "desafio-resultado-puntaje";
	puntaje.textContent = `${estado.puntaje}/${total} · ${precision}%`;

	cab.append(titulo, puntaje);

	const barra = document.createElement("div");
	barra.className = "desafio-barra-precision";
	const fill = document.createElement("div");
	fill.className = "desafio-barra-fill";
	barra.appendChild(fill);

	const lista = document.createElement("ul");
	lista.className = "desafio-resumen-lista";

	estado.preguntasSesion.forEach((p, idx) => {
		const r = estado.respuestas[idx];
		const li = document.createElement("li");
		li.className = `desafio-resumen-item ${r?.correcta ? "is-ok" : "is-fail"}`;
		li.textContent = `#${idx + 1} · ${p.area}`;

		const estadoSpan = document.createElement("span");
		estadoSpan.style.display = "inline-flex";
		estadoSpan.style.alignItems = "center";
		estadoSpan.style.gap = "0.25rem";
		estadoSpan.append(
			crearIcono(r?.correcta ? "check" : "error", "desafio-icono--sm"),
			document.createTextNode(r?.correcta ? "OK" : "ERR"),
		);
		li.appendChild(estadoSpan);
		lista.appendChild(li);
	});

	const btn = document.createElement("button");
	btn.type = "button";
	btn.className = "desafio-btn-reiniciar";
	btn.append(
		crearIcono("reiniciar", "desafio-icono--sm"),
		document.createTextNode("Nuevo intento"),
	);
	btn.addEventListener("click", iniciarSesion);

	art.append(cab, barra, lista, btn);
	els.contenedor.appendChild(art);
	actualizarNav();
}

function render() {
	if (!els) return;
	if (estado.preguntasSesion.length === 0) {
		iniciarSesion();
		return;
	}
	if (estado.enResumen) renderFinal();
	else renderPregunta();
}

function vincularParalaje() {
	const puntero = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
	if (!puntero || movimientoReducido() || !els.reticula) return;

	let x = 0;
	let y = 0;
	let raf = 0;

	const aplicar = () => {
		raf = 0;
		els.reticula.style.setProperty("--rx", `${(x * 28).toFixed(1)}px`);
		els.reticula.style.setProperty("--ry", `${(y * 18).toFixed(1)}px`);
	};

	els.root.addEventListener("pointermove", e => {
		const r = els.root.getBoundingClientRect();
		x = (e.clientX - r.left) / r.width - 0.5;
		y = (e.clientY - r.top) / r.height - 0.5;
		if (!raf) raf = requestAnimationFrame(aplicar);
	});

	els.root.addEventListener("pointerleave", () => {
		x = 0;
		y = 0;
		if (!raf) raf = requestAnimationFrame(aplicar);
	});
}

function vincularPausaFueraDePantalla() {
	if (typeof IntersectionObserver === "undefined" || !els?.root) return;
	new IntersectionObserver(
		([entrada]) => {
			els.root.classList.toggle("is-pausada", !entrada.isIntersecting);
		},
		{ threshold: 0.05 },
	).observe(els.root);
}

function vincularEventos() {
	if (vinculado) return;
	vinculado = true;

	els.btnNuevoIntento?.addEventListener("click", iniciarSesion);
	els.btnNuevoIntentoNav?.addEventListener("click", e => {
		e.preventDefault();
		iniciarSesion();
	});

	document.addEventListener("keydown", e => {
		if (estado.enResumen || estado.respuestas[estado.indiceActual]) return;
		if (!els?.root?.matches(":hover, :focus-within")) return;

		const mapa = {
			"1": 0,
			a: 0,
			"2": 1,
			b: 1,
			"3": 2,
			c: 2,
			"4": 3,
			d: 3,
		};
		const tecla = e.key.toLowerCase();
		if (tecla in mapa) {
			const pregunta = estado.preguntasSesion[estado.indiceActual];
			if (pregunta && mapa[tecla] < pregunta.opciones.length) {
				e.preventDefault();
				responder(mapa[tecla]);
			}
		}
	});

	vincularParalaje();
	vincularPausaFueraDePantalla();
}

function init() {
	resolverElementos();
	if (!els?.contenedor) return;
	vincularEventos();
	iniciarSesion();
}

export { init as initDesafio, iniciarSesion as reiniciarDesafio };