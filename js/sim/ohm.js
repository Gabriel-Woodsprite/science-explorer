// js/sim/ohm.js
/**
 * Modelo físico de la Ley de Ohm con efectos no óhmicos.
 * Funciones puras: no tocan el DOM.
 */

export const EFECTOS = {
	NONE: "none",
	JOULE: "joule",
	DIODE: "diode",
	RUPTURE: "rupture",
};

/**
 * Calcula corriente, resistencia efectiva, temperatura y potencia.
 * @param {Object} params
 * @param {number} params.V        Voltaje aplicado (V)
 * @param {number} params.R_base   Resistencia base (Ω)
 * @param {number} params.T_amb    Temperatura ambiente (°C)
 * @param {number} params.alpha    Coeficiente térmico
 * @param {string} params.effect   Uno de EFECTOS
 * @returns {{I:number, R_eff:number, T_res:number, P:number}}
 */
export function calcularCorriente({ V, R_base, T_amb, alpha, effect }) {
	if (V <= 0) {
		return { I: 0, R_eff: R_base, T_res: T_amb, P: 0 };
	}

	let R_eff = R_base;
	let I = 0;
	let T_res = T_amb;

	if (effect === EFECTOS.NONE) {
		I = V / R_base;
		R_eff = R_base;
	} else if (effect === EFECTOS.JOULE) {
		// Acoplamiento térmico iterativo: P = I²R, T = T_amb + k·P
		let T = T_amb;
		const k = 0.8;
		for (let iter = 0; iter < 15; iter++) {
			R_eff = R_base * (1 + alpha * (T - T_amb));
			I = V / R_eff;
			const P = I * I * R_eff;
			T = T_amb + k * P;
		}
		R_eff = R_base * (1 + alpha * (T - T_amb));
		I = V / R_eff;
		T_res = T;
	} else if (effect === EFECTOS.DIODE) {
		// Modelo tipo Shockley suave con saturación
		const Is = 0.01;
		const nVt = 0.15 + R_base * 0.05;
		I = Is * (Math.exp(V / nVt) - 1);
		const I_max = 12;
		if (I > I_max) I = I_max;
		R_eff = V / (I || 1e-6);
	} else if (effect === EFECTOS.RUPTURE) {
		// Óhmico hasta V_rupt, luego R cae a 10%
		const V_rupt = 6 + R_base * 0.5;
		if (V < V_rupt) {
			I = V / R_base;
			R_eff = R_base;
		} else {
			R_eff = R_base * 0.1;
			I = V_rupt / R_base + (V - V_rupt) / R_eff;
		}
	}

	const P = I * I * R_eff;
	return { I, R_eff, T_res, P };
}

/**
 * Genera filas para la tabla de valores V-I-R.
 * @param {Object} params  Mismos que calcularCorriente
 * @param {number} [steps=10]
 * @param {number} [vMax=10]
 * @returns {Array<{v:string,i:string,r:string}>}
 */
export function generarTabla({
	R_base,
	T_amb,
	alpha,
	effect,
	steps = 10,
	vMax = 10,
}) {
	const filas = [];
	for (let i = 0; i < steps; i++) {
		const v = (i + 1) * (vMax / steps);
		const res = calcularCorriente({ V: v, R_base, T_amb, alpha, effect });
		filas.push({
			v: v.toFixed(1),
			i: res.I.toFixed(2),
			r: res.R_eff.toFixed(2),
		});
	}
	return filas;
}

/**
 * Etiqueta legible del efecto activo.
 */
export function nombreEfecto(effect) {
	switch (effect) {
		case EFECTOS.JOULE:
			return "Efecto Joule: R aumenta con la temperatura";
		case EFECTOS.DIODE:
			return "Semiconductor: saturación exponencial";
		case EFECTOS.RUPTURE:
			return "Ruptura dieléctrica: R cae bruscamente";
		case EFECTOS.NONE:
		default:
			return "Conductor óhmico ideal";
	}
}

/** Estado inicial por defecto. */
export const ESTADO_INICIAL = {
	mode: "V",
	effect: EFECTOS.NONE,
	V: 4,
	R_base: 1,
	T_amb: 25,
	alpha: 0.004,
};
