// js/controller/laboratorioController.js
import {
	calcularCorriente,
	generarTabla,
	nombreEfecto,
	ESTADO_INICIAL,
	EFECTOS,
} from "../sim/ohm.js";

const estado = {
	mode: ESTADO_INICIAL.mode,
	effect: ESTADO_INICIAL.effect,
	V: ESTADO_INICIAL.V,
	R_base: ESTADO_INICIAL.R_base,
	T_amb: ESTADO_INICIAL.T_amb,
	alpha: ESTADO_INICIAL.alpha,
	I: 0,
	R_eff: 0,
	T_res: 0,
	power: 0,
	vistaActiva: "ohm",
};

let els = null;
let vinculado = false;

function resolverElementos() {
	const root = document.querySelector("#simulacion-ohm-root");
	if (!root) return;

	const q = sel => root.querySelector(sel);

	els = {
		root,
		formula: q('[data-ohm="formula"]'),
		effect: q('[data-ohm="effect"]'),
		formulaDisplay: q('[data-ohm="formulaDisplay"]'),
		reset: q('[data-ohm="reset"]'),
		v: q('[data-ohm="v"]'),
		r: q('[data-ohm="r"]'),
		temp: q('[data-ohm="temp"]'),
		alpha: q('[data-ohm="alpha"]'),
		vLabel: q('[data-ohm="vLabel"]'),
		rLabel: q('[data-ohm="rLabel"]'),
		tempLabel: q('[data-ohm="tempLabel"]'),
		alphaLabel: q('[data-ohm="alphaLabel"]'),
		ammeterValue: q('[data-ohm="ammeterValue"]'),
		tableBody: q('[data-ohm="tableBody"]'),
		canvas: q('[data-ohm="canvas"]'),
		status: q('[data-ohm="status"]'),
		wireFlow: q('[data-ohm="wireFlow"]'),
		resistorBody: q('[data-ohm="resistorBody"]'),
		tempFill: q('[data-ohm="tempFill"]'),
		battery: q('[data-ohm="battery"]'),
		ammeter: q('[data-ohm="ammeter"]'),
	};
}

// ---------- Vistas ----------
function mostrarVista(id) {
	const vistas = document.querySelectorAll(
		"#laboratorio .laboratorio-vista[data-vista]",
	);
	if (!vistas.length) return;

	const idValido = ["ohm", "mru", "autonomo"].includes(id) ? id : "ohm";
	estado.vistaActiva = idValido;

	vistas.forEach(v => {
		const esActiva = v.dataset.vista === idValido;
		v.hidden = !esActiva;
	});

	// El canvas necesita tamaño real: redibujar tras hacerse visible
	if (idValido === "ohm") {
		requestAnimationFrame(() => {
			renderGrafica();
			renderVisuales();
		});
	}
}

function resolverVistaDesdeHash() {
	const hash = window.location.hash.replace("#", "");
	if (hash === "simulacion-ohm") return "ohm";
	if (hash === "simulacion-mru") return "mru";
	if (hash === "simulacion-autonomo") return "autonomo";
	return null;
}

// ---------- Tabla ----------
function renderTabla() {
	if (!els.tableBody) return;
	const filas = generarTabla({
		R_base: estado.R_base,
		T_amb: estado.T_amb,
		alpha: estado.alpha,
		effect: estado.effect,
	});
	const frag = document.createDocumentFragment();
	filas.forEach(f => {
		const tr = document.createElement("tr");
		tr.innerHTML = `<td>${f.v}</td><td>${f.i}</td><td>${f.r}</td>`;
		frag.appendChild(tr);
	});
	els.tableBody.replaceChildren(frag);
}

// ---------- Gráfica ----------
function renderGrafica() {
	const canvas = els.canvas;
	if (!canvas) return;
	// Si la vista no está visible, el rect mide 0 → salir sin romper
	const rect = canvas.parentElement.getBoundingClientRect();
	if (rect.width === 0 || rect.height === 0) return;

	const ctx = canvas.getContext("2d");
	const dpr = window.devicePixelRatio || 1;
	canvas.width = rect.width * dpr;
	canvas.height = rect.height * dpr;
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

	const width = rect.width;
	const height = rect.height;
	const padding = 45;
	const x0 = padding;
	const y0 = height - padding;
	const xMax = 10;
	const yMax = 8;
	const scaleX = (width - padding * 1.5) / xMax;
	const scaleY = (height - padding * 1.5) / yMax;

	ctx.clearRect(0, 0, width, height);

	ctx.strokeStyle = "#1f2f4d";
	ctx.lineWidth = 1;
	for (let i = 0; i <= xMax; i++) {
		const x = x0 + i * scaleX;
		ctx.beginPath();
		ctx.moveTo(x, y0);
		ctx.lineTo(x, padding / 2);
		ctx.stroke();
	}
	for (let i = 0; i <= yMax; i++) {
		const y = y0 - i * scaleY;
		ctx.beginPath();
		ctx.moveTo(x0, y);
		ctx.lineTo(width - padding / 2, y);
		ctx.stroke();
	}

	ctx.strokeStyle = "#a0c4ff";
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.moveTo(x0, padding / 2);
	ctx.lineTo(x0, y0);
	ctx.lineTo(width - padding / 2, y0);
	ctx.stroke();

	ctx.font = "11px sans-serif";
	ctx.fillStyle = "#a0c4ff";
	ctx.textAlign = "center";
	for (let i = 1; i <= xMax; i++) {
		ctx.fillText(i, x0 + i * scaleX, y0 + 16);
	}
	ctx.textAlign = "right";
	for (let i = 1; i <= yMax; i++) {
		ctx.fillText(i, x0 - 8, y0 - i * scaleY + 4);
	}

	ctx.beginPath();
	ctx.strokeStyle = "rgba(160, 196, 255, 0.4)";
	ctx.lineWidth = 1.5;
	ctx.setLineDash([6, 4]);
	ctx.moveTo(x0, y0);
	const idealSlope = 1 / estado.R_base;
	const idealEndV = Math.min(xMax, yMax / idealSlope);
	ctx.lineTo(x0 + idealEndV * scaleX, y0 - idealEndV * idealSlope * scaleY);
	ctx.stroke();
	ctx.setLineDash([]);

	ctx.beginPath();
	ctx.strokeStyle = "#e94560";
	ctx.lineWidth = 3;
	const samples = 200;
	let started = false;
	for (let i = 0; i <= samples; i++) {
		const v = (i / samples) * xMax;
		const res = calcularCorriente({
			V: v,
			R_base: estado.R_base,
			T_amb: estado.T_amb,
			alpha: estado.alpha,
			effect: estado.effect,
		});
		const yVal = Math.min(res.I, yMax);
		const px = x0 + v * scaleX;
		const py = y0 - yVal * scaleY;
		if (!started) {
			ctx.moveTo(px, py);
			started = true;
		} else {
			ctx.lineTo(px, py);
		}
	}
	ctx.stroke();

	const pointX = x0 + Math.min(estado.V, xMax) * scaleX;
	const pointY = y0 - Math.min(estado.I, yMax) * scaleY;

	ctx.setLineDash([4, 4]);
	ctx.strokeStyle = "#ffcc00";
	ctx.lineWidth = 1;
	ctx.beginPath();
	ctx.moveTo(pointX, y0);
	ctx.lineTo(pointX, pointY);
	ctx.moveTo(x0, pointY);
	ctx.lineTo(pointX, pointY);
	ctx.stroke();
	ctx.setLineDash([]);

	ctx.beginPath();
	ctx.fillStyle = "#ffcc00";
	ctx.arc(pointX, pointY, 6, 0, Math.PI * 2);
	ctx.fill();
	ctx.strokeStyle = "#000";
	ctx.lineWidth = 1.5;
	ctx.stroke();
}

// ---------- Visuales ----------
function renderVisuales() {
	if (!els.wireFlow) return;

	const speed = Math.max(0.05, 0.6 / (1 + estado.I * 0.5));
	els.wireFlow.style.animationDuration = speed + "s";
	els.wireFlow.style.opacity = estado.I > 0.01 ? "1" : "0.15";

	if (els.battery) {
		const battGlow = Math.min(30, estado.power * 2);
		els.battery.style.boxShadow = `0 0 ${battGlow}px rgba(255, 200, 0, 0.8)`;
	}

	if (els.ammeter) {
		const ampGlow = Math.min(25, 5 + estado.I * 3);
		els.ammeter.style.boxShadow = `0 0 ${ampGlow}px rgba(255, 242, 0, 0.7)`;
	}

	if (els.resistorBody && els.tempFill) {
		const tempNorm = Math.max(
			0,
			Math.min(1, (estado.T_res - estado.T_amb) / 60),
		);
		if (estado.effect === EFECTOS.JOULE) {
			const hue = 30 * (1 - tempNorm);
			els.resistorBody.style.background = `linear-gradient(180deg, hsl(${hue}, 90%, ${40 + tempNorm * 30}%), #5d4037)`;
			els.resistorBody.style.boxShadow = `0 0 ${15 + tempNorm * 25}px rgba(255, 87, 34, ${0.3 + tempNorm * 0.7})`;
			els.tempFill.style.height = tempNorm * 100 + "%";
		} else {
			els.resistorBody.style.background =
				"linear-gradient(180deg, #8d6e63, #5d4037)";
			els.resistorBody.style.boxShadow = "0 0 10px rgba(255, 87, 34, 0)";
			els.tempFill.style.height = "0%";
		}
	}
}

// ---------- Render principal ----------
function render() {
	if (!els) return;

	const res = calcularCorriente({
		V: estado.V,
		R_base: estado.R_base,
		T_amb: estado.T_amb,
		alpha: estado.alpha,
		effect: estado.effect,
	});

	estado.I = res.I;
	estado.R_eff = res.R_eff;
	estado.T_res = res.T_res;
	estado.power = res.P;

	if (els.vLabel) els.vLabel.textContent = estado.V.toFixed(1) + " V";
	if (els.rLabel) els.rLabel.textContent = estado.R_base.toFixed(1) + " Ω";
	if (els.tempLabel)
		els.tempLabel.textContent = estado.T_amb.toFixed(0) + " °C";
	if (els.alphaLabel) els.alphaLabel.textContent = estado.alpha.toFixed(3);
	if (els.ammeterValue) els.ammeterValue.textContent = res.I.toFixed(2) + " A";

	if (els.formulaDisplay) {
		if (estado.mode === "V") {
			els.formulaDisplay.textContent = `V = ${res.I.toFixed(2)}A × ${res.R_eff.toFixed(2)}Ω = ${(res.I * res.R_eff).toFixed(2)}V`;
		} else if (estado.mode === "I") {
			els.formulaDisplay.textContent = `I = ${estado.V.toFixed(1)}V / ${res.R_eff.toFixed(2)}Ω = ${res.I.toFixed(2)}A`;
		} else {
			els.formulaDisplay.textContent = `R = ${estado.V.toFixed(1)}V / ${res.I.toFixed(2)}A = ${res.R_eff.toFixed(2)}Ω`;
		}
	}

	if (els.status) {
		els.status.textContent =
			nombreEfecto(estado.effect) + ` | R_eff = ${res.R_eff.toFixed(2)} Ω`;
	}

	renderTabla();
	renderGrafica();
	renderVisuales();
}

// ---------- Eventos ----------
function vincularEventos() {
	if (!els || vinculado) return;
	vinculado = true;

	if (els.formula) {
		els.formula.addEventListener("change", e => {
			estado.mode = e.target.value;
			render();
		});
	}

	if (els.effect) {
		els.effect.addEventListener("change", e => {
			estado.effect = e.target.value;
			if (estado.effect === EFECTOS.DIODE && els.v) {
				els.v.max = "3";
				if (Number(els.v.value) > 3) els.v.value = "1.5";
				estado.V = Number(els.v.value);
			} else if (els.v) {
				els.v.max = "12";
			}
			render();
		});
	}

	if (els.v) {
		els.v.addEventListener("input", e => {
			estado.V = parseFloat(e.target.value);
			render();
		});
	}
	if (els.r) {
		els.r.addEventListener("input", e => {
			estado.R_base = parseFloat(e.target.value);
			render();
		});
	}
	if (els.temp) {
		els.temp.addEventListener("input", e => {
			estado.T_amb = parseFloat(e.target.value);
			render();
		});
	}
	if (els.alpha) {
		els.alpha.addEventListener("input", e => {
			estado.alpha = parseFloat(e.target.value);
			render();
		});
	}

	if (els.reset) {
		els.reset.addEventListener("click", () => {
			estado.mode = ESTADO_INICIAL.mode;
			estado.effect = ESTADO_INICIAL.effect;
			estado.V = ESTADO_INICIAL.V;
			estado.R_base = ESTADO_INICIAL.R_base;
			estado.T_amb = ESTADO_INICIAL.T_amb;
			estado.alpha = ESTADO_INICIAL.alpha;

			if (els.formula) els.formula.value = estado.mode;
			if (els.effect) els.effect.value = estado.effect;
			if (els.v) {
				els.v.max = "12";
				els.v.value = String(estado.V);
			}
			if (els.r) els.r.value = String(estado.R_base);
			if (els.temp) els.temp.value = String(estado.T_amb);
			if (els.alpha) els.alpha.value = String(estado.alpha);

			render();
		});
	}

	window.addEventListener("resize", renderGrafica);

	// Navegación entre vistas desde el nav contextual
	document.addEventListener("click", e => {
		const enlace = e.target.closest(
			'a[href="#simulacion-ohm"], a[href="#simulacion-mru"], a[href="#simulacion-autonomo"]',
		);
		if (!enlace) return;
		const hash = enlace.getAttribute("href").slice(1);
		const vista =
			hash === "simulacion-ohm"
				? "ohm"
				: hash === "simulacion-mru"
					? "mru"
					: "autonomo";
		mostrarVista(vista);
	});

	// Sincroniza si el usuario navega por URL
	window.addEventListener("hashchange", () => {
		const vista = resolverVistaDesdeHash();
		if (vista) mostrarVista(vista);
	});
}

// ---------- Init ----------
function init() {
	resolverElementos();
	if (!els?.root) return;

	vincularEventos();

	if (els.v) estado.V = parseFloat(els.v.value);
	if (els.r) estado.R_base = parseFloat(els.r.value);
	if (els.temp) estado.T_amb = parseFloat(els.temp.value);
	if (els.alpha) estado.alpha = parseFloat(els.alpha.value);
	if (els.formula) estado.mode = els.formula.value;
	if (els.effect) estado.effect = els.effect.value;

	// Vista inicial según hash o por defecto ohm
	const vistaInicial = resolverVistaDesdeHash() || "ohm";
	mostrarVista(vistaInicial);

	render();
}

export { init as initLaboratorio, render as renderOhm, mostrarVista };
