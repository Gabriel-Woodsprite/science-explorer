// js/controller/inicioController.js
import { fichas, cientificos } from "../model/datos.js";

// 3 experimentos = simuladores disponibles en Laboratorio (ohm, mru, autonomo)
const EXPERIMENTOS = ["ohm", "mru", "autonomo"];

// Iconos Lucide en línea (sin dependencias)
const NS = "http://www.w3.org/2000/svg";
const ICONOS = {
	cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
	medicina:
		'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
	auto: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
	robot:
		'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
	cosmos:
		'<path d="M20.341 6.484A10 10 0 0 1 10.266 21.85"/><path d="M3.659 17.516A10 10 0 0 1 13.74 2.152"/><circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/>',
	flecha: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
};

const AREAS_TEMATICAS = [
	{
		area: "IA y ciencias de la computación",
		etiqueta: "Computación e IA",
		icono: "cpu",
	},
	{
		area: "Medicina y hospitales inteligentes",
		etiqueta: "Medicina",
		icono: "medicina",
	},
	{
		area: "Vehículos y aeronaves autónomas",
		etiqueta: "Sistemas autónomos",
		icono: "auto",
	},
	{ area: "Robótica inteligente", etiqueta: "Robótica", icono: "robot" },
	{
		area: "Cosmos, astronomía y exploración espacial",
		etiqueta: "Cosmos",
		icono: "cosmos",
	},
];

let els = null;
let destacadoId = null;
let vinculado = false;
let contadoresAnimados = false;

function movimientoReducido() {
	return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function crearIcono(nombre, clase = "") {
	const svg = document.createElementNS(NS, "svg");
	svg.setAttribute("class", `inicio-icono ${clase}`.trim());
	svg.setAttribute("viewBox", "0 0 24 24");
	svg.setAttribute("aria-hidden", "true");
	svg.innerHTML = ICONOS[nombre] || "";
	return svg;
}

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
		tPrev: q("#inicio-tematicas-prev"),
		tNext: q("#inicio-tematicas-next"),
		destacado: q("#inicio-destacado"),
		indice: q("#inicio-destacado-indice"),
		btnMostrarOtro: q("#btn-mostrar-otro-destacado"),
		btnVerFicha: q("#btn-ver-ficha-destacado"),
		capa: q(".inicio-fondo-capa"),
		fondoImgs: Array.from(root.querySelectorAll(".inicio-fondo-img")),
		orbita: q(".inicio-orbita"),
	};
}

// ---------- Contadores desde datos ----------
function animarNumero(el, destino) {
	if (!el) return;
	if (movimientoReducido() || destino <= 0) {
		el.textContent = String(destino);
		return;
	}
	const duracion = 1100;
	const inicio = performance.now();
	const paso = ahora => {
		const p = Math.min(1, (ahora - inicio) / duracion);
		const suave = 1 - Math.pow(1 - p, 3);
		el.textContent = String(Math.round(destino * suave));
		if (p < 1) requestAnimationFrame(paso);
	};
	requestAnimationFrame(paso);
}

function actualizarContadores() {
	const valores = [
		[els.contadorDescubrimientos, fichas.length],
		[els.contadorCientificos, cientificos.length],
		[els.contadorExperimentos, EXPERIMENTOS.length],
	];

	valores.forEach(([el, n]) => {
		if (!el) return;
		// Solo la primera vez se anima; en re-renders se muestra el valor directo
		if (contadoresAnimados) el.textContent = String(n);
		else animarNumero(el, n);
	});
	contadoresAnimados = true;
}

// ---------- Tarjetas temáticas ----------
function renderTematicas() {
	if (!els.gridTematicas) return;
	const frag = document.createDocumentFragment();

	AREAS_TEMATICAS.forEach(({ area, etiqueta, icono }) => {
		const count = fichas.filter(f => f.area === area).length;
		const btn = document.createElement("button");
		btn.type = "button";
		btn.className = "inicio-tematica";
		btn.dataset.area = area;
		btn.setAttribute("aria-label", `Explorar ${etiqueta} (${count})`);

		const cabeza = document.createElement("span");
		cabeza.className = "inicio-tematica-cabeza";
		cabeza.append(crearIcono(icono), crearIcono("flecha", "inicio-tematica-flecha"));

		const nombre = document.createElement("span");
		nombre.className = "inicio-tematica-nombre";
		nombre.textContent = etiqueta;

		const num = document.createElement("span");
		num.className = "inicio-tematica-count";
		num.textContent = `${count} ${count === 1 ? "descubrimiento" : "descubrimientos"}`;

		const pie = document.createElement("span");
		pie.className = "inicio-tematica-pie";
		pie.append(nombre, num);

		btn.append(cabeza, pie);
		frag.appendChild(btn);
	});

	els.gridTematicas.replaceChildren(frag);
	requestAnimationFrame(actualizarNavTematicas);
}

function actualizarNavTematicas() {
	const c = els?.gridTematicas;
	if (!c) return;
	const max = c.scrollWidth - c.clientWidth;
	const nav = els.tPrev?.closest(".inicio-tematicas-nav");
	if (nav) nav.hidden = max <= 4;
	if (els.tPrev) els.tPrev.disabled = c.scrollLeft <= 4;
	if (els.tNext) els.tNext.disabled = c.scrollLeft >= max - 4;
}

function moverTematicas(direccion) {
	const c = els?.gridTematicas;
	if (!c) return;
	c.scrollBy({
		left: direccion * c.clientWidth * 0.8,
		behavior: movimientoReducido() ? "auto" : "smooth",
	});
}

// ---------- Fondo con la imagen del destacado ----------
function mostrarFondo(src) {
	const [a, b] = els.fondoImgs;
	if (!a || !b) return;

	const actual = a.classList.contains("is-activa") ? a : b;
	const entrante = actual === a ? b : a;

	if (!src) {
		a.classList.remove("is-activa");
		b.classList.remove("is-activa");
		return;
	}

	if (actual.getAttribute("src") === src) return;

	entrante.onload = () => {
		entrante.onload = null;
		entrante.classList.add("is-activa");
		actual.classList.remove("is-activa");
	};
	entrante.onerror = () => {
		entrante.onerror = null;
		entrante.classList.remove("is-activa");
		entrante.removeAttribute("src");
	};
	entrante.classList.remove("is-activa");
	entrante.src = src;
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
	const idx = fichas.findIndex(f => f.id === destacadoId);
	const ficha = fichas[idx];

	if (!ficha) {
		els.destacado.replaceChildren();
		if (els.indice) els.indice.textContent = "";
		if (els.btnMostrarOtro) els.btnMostrarOtro.disabled = true;
		if (els.btnVerFicha) els.btnVerFicha.disabled = true;
		mostrarFondo("");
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

	if (els.indice) {
		els.indice.textContent = `${String(idx + 1).padStart(2, "0")}/${String(fichas.length).padStart(2, "0")}`;
	}
	if (els.btnMostrarOtro) els.btnMostrarOtro.disabled = fichas.length < 2;
	if (els.btnVerFicha) els.btnVerFicha.disabled = false;

	mostrarFondo(ficha.imagen || "");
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

// ---------- Efectos: paralaje y pausa fuera de pantalla ----------
function vincularParalaje() {
	const puntero = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
	if (!puntero || movimientoReducido() || !els.capa) return;

	let x = 0;
	let y = 0;
	let raf = 0;

	const aplicar = () => {
		raf = 0;
		els.capa.style.setProperty("--px", `${(x * -22).toFixed(1)}px`);
		els.capa.style.setProperty("--py", `${(y * -14).toFixed(1)}px`);
		els.orbita?.style.setProperty("--ox", `${(x * 34).toFixed(1)}px`);
		els.orbita?.style.setProperty("--oy", `${(y * 22).toFixed(1)}px`);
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
	if (typeof IntersectionObserver === "undefined") return;
	new IntersectionObserver(
		([entrada]) => {
			els.root.classList.toggle("is-pausada", !entrada.isIntersecting);
		},
		{ threshold: 0.05 },
	).observe(els.root);
}

// ---------- Eventos ----------
function vincularEventos() {
	if (vinculado || !els?.root) return;
	vinculado = true;

	// CTA: Explorar descubrimientos
	els.ctaExplorar?.addEventListener("click", e => {
		e.preventDefault();
		irASeccion("descubrimientos");
	});

	// CTA: Desafío científico
	els.ctaDesafio?.addEventListener("click", e => {
		e.preventDefault();
		irASeccion("desafio");
	});

	// Tarjetas temáticas (delegación)
	els.gridTematicas?.addEventListener("click", e => {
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

	// Carrusel de tarjetas temáticas
	els.tPrev?.addEventListener("click", () => moverTematicas(-1));
	els.tNext?.addEventListener("click", () => moverTematicas(1));
	els.gridTematicas?.addEventListener("scroll", actualizarNavTematicas, {
		passive: true,
	});
	if (els.gridTematicas && typeof ResizeObserver !== "undefined") {
		new ResizeObserver(actualizarNavTematicas).observe(els.gridTematicas);
	} else {
		window.addEventListener("resize", actualizarNavTematicas);
	}

	// Mostrar otro destacado
	els.btnMostrarOtro?.addEventListener("click", () => {
		const nuevoId = elegirOtroDestacado();
		if (!nuevoId) return;
		destacadoId = nuevoId;
		renderDestacado();
	});

	// Ver ficha completa: baja a la Biblioteca y abre el detalle
	// (reutiliza el evento que ya escucha buscadorController)
	els.btnVerFicha?.addEventListener("click", () => {
		if (destacadoId === null || destacadoId === undefined) return;
		irASeccion("descubrimientos");
		document.dispatchEvent(
			new CustomEvent("cronologia:abrir-ficha", { detail: { id: destacadoId } }),
		);
	});

	vincularParalaje();
	vincularPausaFueraDePantalla();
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