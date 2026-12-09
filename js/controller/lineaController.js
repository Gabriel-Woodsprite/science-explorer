import { fichas } from "../model/datos.js";

const estado = {
	area: "Todas",
	periodo: "Todos",
};

let els = null;

function resolverElementos() {
	const seccionCronología = document.querySelector("#cronología");

	els = {
		seccion: seccionCronología,
		// Navegación
		area: document.querySelector("#nav-filtro-cronologia-area"),
		periodo: document.querySelector("#nav-filtro-periodo"),
		fromSlider: document.querySelector("#fromSlider"),
		toSlider: document.querySelector("#toSlider"),
		fromInput: document.querySelector("#fromInput"),
		toInput: document.querySelector("#toInput"),
		// Elementos de Sección
		sinResultados: document.querySelector("#linea-sin-resultados"),
		mensajeSinResultados: document.querySelector("mensaje-sin-evento"),
		contenedor: document.querySelector("#contenedor-linea"),
	};
}

function getAnios() {
	return {
		todos: [...new Set(fichas.map(f => f.anio))].sort((a, b) => a < b),
		min: fichas.reduce((prev, act) => (prev.anio < act.anio ? prev : act)),
		max: fichas.reduce((prev, act) => (prev.anio > act.anio ? prev : act)),
	};
}

function poblarSelects() {
	const areas = [...new Set(fichas.map(f => f.area))].sort((a, b) =>
		a.localeCompare(b, "es"),
	);

	if (els.area) {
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
}

function render() {
	const maxIndex = periodos.length - 1;

	els.fromSlider.min = 0;
	els.fromSlider.max = maxIndex;
	els.toSlider.min = 0;
	els.toSlider.max = maxIndex;
	els.fromSlider.step = 1;
	els.toSlider.step = 1;

	els.fromSlider.value = 0;
	els.toSlider.value = 0;
	els.fromInput.value = getAnios()[0];
	els.toInput.value = getAnios().todos[maxIndex];

	els.fromInput.min = getAnios().min;
	els.fromInput.max = getAnios().max;
	els.toInput.min = getAnios().min;
	els.toInput.max = getAnios().max;
}

function getMasCercano(anio) {
	let mejorIdx = 0;
	let mejorDist = Infinity;
	for (let i = 0; i < getAnios().todos.length; i++) {
		const dist = Math.abs(getAnios().todos[i] - anio);
		if (dist < mejorDist) {
			mejorDist = dist;
			mejorIdx = i;
		}
	}

	return mejorIdx;
}

function actualizarConSlider() {
	let fromIdx = Number(els.fromSlider.value);
	let toIdx = Number(els.fromSlider.value);

	if (fromIdx > toIdx) {
		if (document.activeElement === els.fromSlider) {
			fromIdx = toIdx;
			els.fromSlider.value = fromIdx;
		} else {
			toIdx = fromIdx;
			els.toSlider.value = toIdx;
		}
	}

	els.fromInput.value = getAnios().todos[fromIdx];
	els.toInput.value = getAnios().todos[toIdx];

	triggerCambio(getAnios().todos[fromIdx], getAnios().todos[toIdx]);
}

function actualizarConInput(origen) {
	let anioFrom = Number(els.fromInput.value);
	let anioTo = Number(els.toInput.value);

	if (isNaN(anioFrom)) anioFrom = getAnios().min;
	if (isNaN(anioTo)) anioTo = getAnios().max;
	anioFrom = Math.min(Math.max(anioFrom, getAnios().min), getAnios().max);
	anioTo = Math.max(Math.min(Math.max(anioTo, getAnios().min), getAnios().max));

	let fromIdx = getMasCercano(anioFrom);
	let toIdx = getMasCercano(anioTo);

	if (fromIdx > toIdx) {
		if (origen === "from") toIdx = fromIdx;
		else fromIdx = toIdx;
	}

	els.fromSlider.value = fromIdx;
	els.toSlider.value = toIdx;
	els.fromInput.value = getAnios().todos[fromIdx];
	els.toInput.value = getAnios().todos[toIdx];

	triggerCambio(getAnios().todos[fromIdx], getAnios().todos[toIdx]);
}

function triggerCambio(anioDesde, anioHasta) {
	console.log();
}

function vincularEventos() {
	if (els.area) {
		els.area.addEventListener("change", e => {
			estado.area = e.target.value;
			render();
		});
	}
	if (els.fromInput) {
		els.fromInput.addEventListener("input", actualizarConInput("from"));
	}
	if (els.toInput) {
		els.toInput.addEventListener("input", actualizarConInput("to"));
	}
	if (els.fromSlider) {
		els.fromSlider.addEventListener("change", () => actualizarConSlider);
	}
	if (els.toSlider) {
		els.toSlider.addEventListener("change", () => actualizarConSlider);
	}
}

function renderTl() {}

function init() {
	resolverElementos();
	poblarSelects();
	vincularEventos();
	render();
}

export { init as initLineaTiempo };
