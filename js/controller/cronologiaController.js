// js/controller/cronologiaController.js
import { hitos, fichas } from "../model/datos.js";
import { renderHito } from "./datosController.js";
import { initDualRangePeriodo } from "./dualRangePeriod.js";

const estado = {
	area: "Todas",
	anioDesde: null,
	anioHasta: null,
};

let els = null;
let rangoAPI = null;

// Mapa id-ficha → área, para resolver el área de cada hito
const AREA_POR_FICHA = new Map(fichas.map(f => [f.id, f.area]));

function resolverElementos() {
	els = {
		seccion: document.querySelector("#cronologia"),
		area: document.querySelector("#nav-filtro-cronologia-area"),
		contador: document.querySelector("#nav-contador-cronologia"),
		sinResultados: document.querySelector("#cronologia-sin-resultados"),
		mensajeSinResultados: document.querySelector("#mensaje-sin-cronologia"),
		btnLimpiar: document.querySelector("#btn-limpiar-filtros-cronologia"),
		contenedor: document.querySelector("#contenedor-cronologia"),
	};
}

function areaDeHito(hito) {
	return AREA_POR_FICHA.get(hito.descubrimientoId) ?? "Sin clasificar";
}

function poblarSelectAreas() {
	if (!els.area) return;

	// Áreas reales = las de las fichas referenciadas por los hitos
	const areas = [...new Set(hitos.map(h => areaDeHito(h)))].sort((a, b) =>
		a.localeCompare(b, "es"),
	);

	els.area
		.querySelectorAll("option:not([value='Todas'])")
		.forEach(o => o.remove());

	areas.forEach(a => {
		const opt = document.createElement("option");
		opt.value = a;
		opt.textContent = a;
		els.area.appendChild(opt);
	});
}

function getResultados() {
	return hitos
		.filter(h => {
			const area = areaDeHito(h);
			const okArea = estado.area === "Todas" || area === estado.area;
			const okDesde = estado.anioDesde === null || h.anio >= estado.anioDesde;
			const okHasta = estado.anioHasta === null || h.anio <= estado.anioHasta;
			return okArea && okDesde && okHasta;
		})
		.sort((a, b) => a.anio - b.anio);
}

function actualizarContador(n) {
	if (!els.contador) return;
	els.contador.textContent = `${n} hitos`;
}

function sinResultados(n) {
	if (!els.sinResultados) return;
	els.sinResultados.hidden = n !== 0;
	if (n === 0 && els.mensajeSinResultados) {
		els.mensajeSinResultados.textContent =
			"No se encontraron hitos con los filtros seleccionados.";
	}
}

function render() {
	const resultados = getResultados();
	actualizarContador(resultados.length);
	sinResultados(resultados.length);
	if (els.contenedor) renderHito(resultados, els.contenedor);
}

function limpiarFiltros() {
	estado.area = "Todas";
	estado.anioDesde = null;
	estado.anioHasta = null;

	if (els.area) els.area.value = "Todas";
	if (rangoAPI?.reset) rangoAPI.reset();

	render();
}

function vincularEventos() {
	if (els.area) {
		els.area.addEventListener("change", e => {
			estado.area = e.target.value;
			render();
		});
	}
	if (els.btnLimpiar) {
		els.btnLimpiar.addEventListener("click", limpiarFiltros);
	}
}

function initDualRange() {
	if (!hitos.length) return;

	const anios = hitos.map(h => h.anio);
	rangoAPI = initDualRangePeriodo({
		anios,
		onChange: (desde, hasta) => {
			estado.anioDesde = desde;
			estado.anioHasta = hasta;
			render();
		},
	});
}

function init() {
	resolverElementos();
	poblarSelectAreas();
	vincularEventos();
	initDualRange();
	render();
}

export {
	init as buscadorCronologia,
	limpiarFiltros as limpiarFiltrosCronologia,
};
