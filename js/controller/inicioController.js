// js/controller/inicioController.js
import { fichas, cientificos } from "../model/datos.js";

// 3 experimentos = simuladores disponibles en Laboratorio (ohm, mru, autonomo)
const EXPERIMENTOS = ["ohm", "mru", "autonomo"];

const AREAS_TEMATICAS = [
	{ area: "IA y ciencias de la computación", etiqueta: "Computación e IA" },
	{ area: "Medicina y hospitales inteligentes", etiqueta: "Medicina" },
	{ area: "Vehículos y aeronaves autónomas", etiqueta: "Sistemas autónomos" },
	{ area: "Robótica inteligente", etiqueta: "Robótica" },
	{ area: "Cosmos, astronomía y exploración espacial", etiqueta: "Cosmos" },
];

let els = null;
let destacadoId = null;
let vinculado = false;

function resolverElementos() {
	const root = document.querySelector("#inicio");
	if (!root) return;
	const q = sel => root.querySelector(sel);

	els = {
		root,
		titulo: q("#titulo-inicio"),
		subtitulo: q("#subtitulo-inicio"),
		descripcion: q("#descripcion-inicio"),
		ctaExplorar: q("#cta-explorar-descubrimientos"),
		ctaDesafio: q("#cta-desafio"),
		contadorDescubrimientos: q("#contador-descubrimientos"),
		contadorCientificos: q("#contador-cientificos"),
		contadorExperimentos: q("#contador-experimentos"),
		gridTematicas: q("#inicio-tematicas"),
		destacado: q("#inicio-destacado"),
		btnMostrarOtro: q("#btn-mostrar-otro-destacado"),
	};
}

// ---------- Contadores desde datos ----------
function actualizarContadores() {
	if (els.contadorDescubrimientos)
		els.contadorDescubrimientos.textContent = String(fichas.length);
	if (els.contadorCientificos)
		els.contadorCientificos.textContent = String(cientificos.length);
	if (els.contadorExperimentos)
		els.contadorExperimentos.textContent = String(EXPERIMENTOS.length);
}

// ---------- Tarjetas temáticas ----------
function renderTematicas() {
	if (!els.gridTematicas) return;
	const frag = document.createDocumentFragment();

	AREAS_TEMATICAS.forEach(({ area, etiqueta }) => {
		const count = fichas.filter(f => f.area === area).length;
		const btn = document.createElement("button");
		btn.type = "button";
		btn.className = "inicio-tematica";
		btn.dataset.area = area;
		btn.setAttribute("aria-label", `Explorar ${etiqueta} (${count})`);

		const nombre = document.createElement("span");
		nombre.className = "inicio-tematica-nombre";
		nombre.textContent = etiqueta;

		const num = document.createElement("span");
		num.className = "inicio-tematica-count";
		num.textContent = String(count);

		btn.append(nombre, num);
		frag.appendChild(btn);
	});

	els.gridTematicas.replaceChildren(frag);
}

// ---------- Destacado ----------
function elegirDestacadoInicial() {
	if (!fichas.length) return null;
	// Aleatorio entre los 30 (regla 5.2.1)
	const idx = Math.floor(Math.random() * fichas.length);
	return fichas[idx].id;
}

function elegirOtroDestacado() {
	if (fichas.length < 2) return null;
	const candidatos = fichas.filter(f => f.id !== destacadoId);
	const idx = Math.floor(Math.random() * candidatos.length);
	return candidatos[idx].id;
}

function renderDestacado() {
	if (!els.destacado) return;
	const ficha = fichas.find(f => f.id === destacadoId);
	if (!ficha) {
		els.destacado.replaceChildren();
		if (els.btnMostrarOtro) els.btnMostrarOtro.disabled = true;
		return;
	}

	const art = document.createElement("article");
	art.className = "inicio-destacado-card";

	const meta = document.createElement("p");
	meta.className = "inicio-destacado-meta";
	meta.textContent = `${ficha.anio} · ${ficha.area} · ${ficha.tipo}`;

	const titulo = document.createElement("h3");
	titulo.className = "inicio-destacado-titulo";
	titulo.textContent = ficha.titulo;

	const prot = document.createElement("p");
	prot.className = "inicio-destacado-protagonistas";
	const protValor = Array.isArray(ficha.protagonistas)
		? ficha.protagonistas.join(", ")
		: (ficha.protagonistas ?? "");
	prot.textContent = `Protagonistas: ${protValor}`;

	const resumen = document.createElement("p");
	resumen.className = "inicio-destacado-resumen";
	resumen.textContent = ficha.resumen;

	art.append(meta, titulo, prot, resumen);
	els.destacado.replaceChildren(art);

	if (els.btnMostrarOtro) {
		els.btnMostrarOtro.disabled = fichas.length < 2;
	}
}

// ---------- Aplicar filtro de área en Biblioteca ----------
function aplicarFiltroBiblioteca(area) {
	const select = document.querySelector("#nav-filtro-area");
	if (select) {
		select.value = area;
		select.dispatchEvent(new Event("change", { bubbles: true }));
	}
}

// ---------- Scroll a sección ----------
function irASeccion(id) {
	const destino = document.getElementById(id);
	if (!destino) return;
	const scroller = document.querySelector("main");
	if (!scroller) return;

	const scrollerRect = scroller.getBoundingClientRect();
	const destinoRect = destino.getBoundingClientRect();
	const top = scroller.scrollTop + (destinoRect.top - scrollerRect.top);
	scroller.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

// ---------- Eventos ----------
function vincularEventos() {
	if (vinculado || !els?.root) return;
	vinculado = true;

	// CTA: Explorar descubrimientos
	if (els.ctaExplorar) {
		els.ctaExplorar.addEventListener("click", e => {
			e.preventDefault();
			irASeccion("descubrimientos");
		});
	}

	// CTA: Desafío científico
	if (els.ctaDesafio) {
		els.ctaDesafio.addEventListener("click", e => {
			e.preventDefault();
			irASeccion("desafio");
		});
	}

	// Tarjetas temáticas (delegación)
	if (els.gridTematicas) {
		els.gridTematicas.addEventListener("click", e => {
			const btn = e.target.closest(".inicio-tematica");
			if (!btn) return;
			const area = btn.dataset.area;
			if (!area) return;

			// 1) Activar filtro en Biblioteca
			aplicarFiltroBiblioteca(area);

			// 2) Desplazar a Biblioteca
			irASeccion("descubrimientos");

			// 3) Sincronizar nav contextual si está en otra sección
			document.dispatchEvent(
				new CustomEvent("inicio:ir-seccion", {
					detail: { seccion: "descubrimientos" },
				}),
			);
		});
	}

	// Mostrar otro destacado
	if (els.btnMostrarOtro) {
		els.btnMostrarOtro.addEventListener("click", () => {
			const nuevoId = elegirOtroDestacado();
			if (!nuevoId) return;
			destacadoId = nuevoId;
			renderDestacado();
		});
	}
}

// ---------- Render ----------
function render() {
	if (!els) return;
	actualizarContadores();
	renderTematicas();
	renderDestacado();
}

// ---------- Init ----------
function init() {
	resolverElementos();
	if (!els?.root) return;

	destacadoId = elegirDestacadoInicial();
	vincularEventos();
	render();
}

export { init as initInicio, render as renderInicio };
