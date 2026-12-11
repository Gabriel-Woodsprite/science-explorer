/*
 * dualRangePeriodo.js — Dual range de periodo para la línea de tiempo.
 * Los años se obtienen del array de hitos/fichas y se mapean a índices
 * para que el slider avance de año en año disponible (sin saltos vacíos).
 */

/**
 * Configura el dual range.
 * @param {Object}   opts
 * @param {number[]} opts.anios        Lista de años disponibles (con duplicados, se deduplican)
 * @param {Function} opts.onChange     Callback (anioDesde, anioHasta) al cambiar el rango
 */
export function initDualRangePeriodo({ anios, onChange }) {
	const btnToggle = document.getElementById("nav-btn-toggle-periodo");
	const panel = document.getElementById("nav-panel-periodo");
	const fromSlider = document.getElementById("fromSlider");
	const toSlider = document.getElementById("toSlider");
	const fromInput = document.getElementById("fromInput");
	const toInput = document.getElementById("toInput");
	const resumen = document.getElementById("nav-periodo-resumen");
	const trackFill = panel?.querySelector(".slider-track-fill");

	if (
		!btnToggle ||
		!panel ||
		!fromSlider ||
		!toSlider ||
		!fromInput ||
		!toInput
	) {
		console.warn(
			"[dualRangePeriodo] Faltan elementos del DOM. ¿Se ejecutó antes de tiempo?",
		);
		return;
	}

	// --- 1. Preparar años ordenados y únicos ---
	const aniosUnicos = [...new Set(anios)]
		.filter(a => Number.isFinite(a))
		.sort((a, b) => a - b);

	if (aniosUnicos.length === 0) {
		console.warn("[dualRangePeriodo] No hay años disponibles.");
		return;
	}

	const anioMin = aniosUnicos[0];
	const anioMax = aniosUnicos[aniosUnicos.length - 1];
	const maxIndex = aniosUnicos.length - 1;

	// --- 2. Configurar sliders e inputs ---
	[fromSlider, toSlider].forEach(sl => {
		sl.min = "0";
		sl.max = String(maxIndex);
		sl.step = "1";
	});
	fromInput.min = String(anioMin);
	fromInput.max = String(anioMax);
	toInput.min = String(anioMin);
	toInput.max = String(anioMax);

	// --- 3. Estado interno ---
	let fromIdx = 0;
	let toIdx = maxIndex;

	// --- 4. Helpers ---
	function indiceMasCercano(anio) {
		let mejor = 0;
		let dist = Infinity;
		for (let i = 0; i < aniosUnicos.length; i++) {
			const d = Math.abs(aniosUnicos[i] - anio);
			if (d < dist) {
				dist = d;
				mejor = i;
			}
		}
		return mejor;
	}

	function pintarTrack() {
		if (!trackFill || maxIndex === 0) return;
		const pctFrom = (fromIdx / maxIndex) * 100;
		const pctTo = (toIdx / maxIndex) * 100;
		trackFill.style.left = pctFrom + "%";
		trackFill.style.width = pctTo - pctFrom + "%";
	}

	function reflejarUI() {
		fromSlider.value = String(fromIdx);
		toSlider.value = String(toIdx);
		fromInput.value = String(aniosUnicos[fromIdx]);
		toInput.value = String(aniosUnicos[toIdx]);
		if (resumen) {
			resumen.textContent = `${aniosUnicos[fromIdx]}–${aniosUnicos[toIdx]}`;
		}
		pintarTrack();
	}

	function emitirCambio() {
		if (typeof onChange === "function") {
			onChange(aniosUnicos[fromIdx], aniosUnicos[toIdx]);
		}
	}

	// --- 5. Sincronización sliders ---
	function desdeSliders() {
		fromIdx = Number(fromSlider.value);
		toIdx = Number(toSlider.value);

		if (fromIdx > toIdx) {
			if (document.activeElement === fromSlider) {
				fromIdx = toIdx;
			} else {
				toIdx = fromIdx;
			}
		}
		reflejarUI();
		emitirCambio();
	}

	// --- 6. Sincronización inputs numéricos ---
	function desdeInput(origen) {
		let aFrom = Number(fromInput.value);
		let aTo = Number(toInput.value);

		if (!Number.isFinite(aFrom)) aFrom = anioMin;
		if (!Number.isFinite(aTo)) aTo = anioMax;

		aFrom = Math.min(Math.max(aFrom, anioMin), anioMax);
		aTo = Math.min(Math.max(aTo, anioMin), anioMax);

		let iFrom = indiceMasCercano(aFrom);
		let iTo = indiceMasCercano(aTo);

		if (iFrom > iTo) {
			if (origen === "from") iTo = iFrom;
			else iFrom = iTo;
		}

		fromIdx = iFrom;
		toIdx = iTo;
		reflejarUI();
		emitirCambio();
	}

	// --- 7. Eventos ---
	fromSlider.addEventListener("input", desdeSliders);
	toSlider.addEventListener("input", desdeSliders);
	fromInput.addEventListener("change", () => desdeInput("from"));
	toInput.addEventListener("change", () => desdeInput("to"));

	// Enter en inputs: aplicar ya
	[fromInput, toInput].forEach(inp => {
		inp.addEventListener("keydown", e => {
			if (e.key === "Enter") {
				e.preventDefault();
				inp.blur();
			}
		});
	});

	// --- 8. Toggle del panel ---
	btnToggle.addEventListener("click", e => {
		e.preventDefault();
		const abierto = btnToggle.getAttribute("aria-expanded") === "true";
		btnToggle.setAttribute("aria-expanded", String(!abierto));
		panel.hidden = abierto;
	});

	// Cerrar al hacer clic fuera
	document.addEventListener("click", e => {
		if (panel.hidden) return;
		if (panel.contains(e.target) || btnToggle.contains(e.target)) return;
		panel.hidden = true;
		btnToggle.setAttribute("aria-expanded", "false");
	});

	// Cerrar con Escape
	document.addEventListener("keydown", e => {
		if (e.key === "Escape" && !panel.hidden) {
			panel.hidden = true;
			btnToggle.setAttribute("aria-expanded", "false");
		}
	});

	// --- 9. Inicializar ---
	reflejarUI();
	// No emitimos cambio al inicio para no filtrar antes de que el usuario decida.
	// Si quieres que filtre desde el arranque, descomenta:
	// emitirCambio();

	// API pública por si necesitas resetear desde fuera
	return {
		reset() {
			fromIdx = 0;
			toIdx = maxIndex;
			reflejarUI();
			emitirCambio();
		},
		getRango() {
			return {
				desde: aniosUnicos[fromIdx],
				hasta: aniosUnicos[toIdx],
			};
		},
		anios: aniosUnicos,
	};
}
