import { cientificos } from "../model/datos.js";
import { normalizar } from "../utils/utileria.js";

const INTERVALO_AUTO_MS = 3500;
const DURACION_TRANSICION_MS = 450;

const estado = {
	texto: "",
	disciplinas: "Todas",
	orden: "nombre-asc",
	indiceActivo: 0,
	pausadoPorHover: false,
	transicionToken: 0,
};

let els = null;
let timerAuto = null;
let timerSalida = null;
let timerEntrada = null;

function resolverElementos() {
	const seccion = document.querySelector("#cientificos");
	const escenaFondo = seccion?.querySelector(".cientificos-escena-fondo") || null;
	const imgActiva = document.querySelector("#cientifico-activo-img");

	if (imgActiva) {
		imgActiva.classList.add("cientificos-escena-img--bn");
	}

	let imgColor = document.querySelector("#cientifico-activo-color-img");
	if (!imgColor && escenaFondo && imgActiva) {
		imgColor = document.createElement("img");
		imgColor.id = "cientifico-activo-color-img";
		imgColor.className = "cientificos-escena-img cientificos-escena-img--color";
		imgColor.alt = "";
		imgColor.setAttribute("aria-hidden", "true");
		escenaFondo.appendChild(imgColor);
	}

	els = {
		seccion,
		layout: seccion?.querySelector(".cientificos-layout-escena") || null,
		escenaPrincipal: seccion?.querySelector(".cientificos-escena-principal") || null,
		infoPrincipal: seccion?.querySelector(".cientificos-info-principal") || null,
		buscar: document.querySelector("#nav-buscar-cientifico"),
		disciplina: document.querySelector("#nav-filtro-disciplina"),
		orden: document.querySelector("#nav-orden-cientificos"),
		sinResultados: document.querySelector("#cientificos-sin-resultados"),
		mensajeSinResultados: document.querySelector("#mensaje-sin-cientificos"),
		btnLimpiar: document.querySelector("#btn-limpiar-filtros-cientificos"),
		imgActiva,
		imgColor,
		listaMiniaturas: document.querySelector("#cientificos-lista-miniaturas"),
		tipoActivo: document.querySelector("#cientifico-activo-tipo"),
		nombreActivo: document.querySelector("#cientifico-activo-nombre"),
		periodoActivo: document.querySelector("#cientifico-activo-periodo"),
		lugarActivo: document.querySelector("#cientifico-activo-lugar"),
		disciplinaActiva: document.querySelector("#cientifico-activo-disciplina"),
		rangoTexto: document.querySelector("#cientificos-indice-rango"),
		reglaMarcas: document.querySelector("#cientificos-regla-marcas"),
		btnPrev: document.querySelector("#btn-cientificos-prev"),
		btnNext: document.querySelector("#btn-cientificos-next"),
	};
}

function poblarSelects() {
	if (!els?.disciplina) return;

	const disciplinas = [
		...new Set(
			cientificos
				.map(c => c.disciplinaPrincipal)
				.filter(Boolean)
		),
	].sort((a, b) => a.localeCompare(b, "es"));

	els.disciplina
		.querySelectorAll("option:not([value='Todas'])")
		.forEach(opt => opt.remove());

	disciplinas.forEach(d => {
		const opt = document.createElement("option");
		opt.value = d;
		opt.textContent = d;
		els.disciplina.appendChild(opt);
	});
}

function obtenerLugar(cientifico) {
	return cientifico?.paisOInstitucion || cientifico?.paisInstitucion || "";
}

function obtenerImagen(cientifico) {
	return cientifico?.img || cientifico?.imagen || "";
}

function obtenerMiniatura(cientifico) {
	return cientifico?.imgColor || cientifico?.imagenColor || obtenerImagen(cientifico);
}

function comparador(cientifico, texto) {
	if (!texto) return true;

	const t = normalizar(texto);
	const enNombre = normalizar(cientifico.nombre || "").includes(t);
	const enLugar = normalizar(obtenerLugar(cientifico)).includes(t);
	const enDisciplina = normalizar(cientifico.disciplinaPrincipal || "").includes(t);
	const enPeriodo = normalizar(cientifico.periodo || "").includes(t);

	return enNombre || enLugar || enDisciplina || enPeriodo;
}

function ordenarLista(lista, orden) {
	const copia = [...lista];

	switch (orden) {
		case "nombre-desc":
			copia.sort((a, b) =>
				(b.nombre || "").localeCompare(a.nombre || "", "es")
			);
			break;
		case "nombre-asc":
		default:
			copia.sort((a, b) =>
				(a.nombre || "").localeCompare(b.nombre || "", "es")
			);
			break;
	}

	return copia;
}

function getResultados() {
	const texto = normalizar(estado.texto);

	const filtrados = cientificos.filter(c => {
		const okTexto = comparador(c, texto);
		const okDisciplina =
			estado.disciplinas === "Todas" ||
			c.disciplinaPrincipal === estado.disciplinas;

		return okTexto && okDisciplina;
	});

	return ordenarLista(filtrados, estado.orden);
}

function actualizarEstadoSinResultados(total) {
	if (!els?.sinResultados) return;

	const vacio = total === 0;
	els.sinResultados.hidden = !vacio;

	if (vacio && els.mensajeSinResultados) {
		els.mensajeSinResultados.textContent =
			"No se encontraron perfiles con los filtros seleccionados.";
	}

	if (els.layout) {
		els.layout.classList.toggle("is-sin-resultados", vacio);
	}
}

function renderMiniaturas(resultados, activoIdx) {
	if (!els?.listaMiniaturas) return;

	els.listaMiniaturas.innerHTML = "";

	resultados.forEach((cientifico, idx) => {
		const li = document.createElement("li");
		li.className = "cientificos-miniatura-item";

		const btn = document.createElement("button");
		btn.type = "button";
		btn.className = "cientificos-miniatura-btn";
		const esActivo = idx === activoIdx;
		btn.classList.toggle("is-activa", esActivo);
		btn.setAttribute("aria-pressed", String(esActivo));
		btn.setAttribute("aria-label", `Seleccionar a ${cientifico.nombre}`);
		btn.dataset.indice = String(idx);

		const srcColor = obtenerMiniatura(cientifico);
		const srcFallback = obtenerImagen(cientifico);

		const thumb = document.createElement("img");
		thumb.className = "cientificos-miniatura-thumb";
		thumb.src = srcColor;
		thumb.alt = cientifico.nombre || "";
		thumb.loading = "lazy";
		thumb.decoding = "async";

		if (srcFallback && srcColor !== srcFallback) {
			thumb.addEventListener(
				"error",
				() => {
					if (thumb.src !== srcFallback) {
						thumb.src = srcFallback;
					}
				},
				{ once: true },
			);
		}

		btn.appendChild(thumb);

		if (esActivo) {
			const nombreSpan = document.createElement("span");
			nombreSpan.className = "cientificos-miniatura-nombre";
			nombreSpan.textContent = cientifico.nombre || "";
			btn.appendChild(nombreSpan);
		}

		li.appendChild(btn);
		els.listaMiniaturas.appendChild(li);
	});
}

function renderRegla(total, activoIdx) {
	if (els?.rangoTexto) {
		const actualStr = String(total === 0 ? 0 : activoIdx + 1).padStart(2, "0");
		const totalStr = String(total).padStart(2, "0");
		els.rangoTexto.textContent = `${actualStr} / ${totalStr}`;
	}

	if (els?.reglaMarcas) {
		els.reglaMarcas.innerHTML = "";

		for (let i = 0; i < total; i += 1) {
			const marca = document.createElement("button");
			marca.type = "button";
			marca.className = "cientificos-regla-marca";
			marca.classList.toggle("is-activa", i === activoIdx);
			marca.dataset.indice = String(i);
			marca.setAttribute("aria-label", `Ir al perfil ${i + 1}`);
			els.reglaMarcas.appendChild(marca);
		}
	}

	if (els?.btnPrev) {
		els.btnPrev.disabled = total <= 1;
	}

	if (els?.btnNext) {
		els.btnNext.disabled = total <= 1;
	}
}

function limpiarCamposActivos() {
	if (els?.imgActiva) {
		els.imgActiva.src = "";
		els.imgActiva.alt = "";
		els.imgActiva.classList.remove("is-oculta");
	}
	if (els?.imgColor) {
		els.imgColor.src = "";
	}
	if (els?.tipoActivo) els.tipoActivo.textContent = "";
	if (els?.nombreActivo) els.nombreActivo.textContent = "";
	if (els?.periodoActivo) els.periodoActivo.textContent = "";
	if (els?.lugarActivo) els.lugarActivo.textContent = "";
	if (els?.disciplinaActiva) els.disciplinaActiva.textContent = "";
}

function aplicarTextosYColor(actual, imgBN, imgColor) {
	if (els?.imgColor) {
		els.imgColor.src = imgColor;
		if (imgBN && imgColor !== imgBN) {
			els.imgColor.addEventListener(
				"error",
				() => {
					if (els.imgColor && els.imgColor.src !== imgBN) {
						els.imgColor.src = imgBN;
					}
				},
				{ once: true },
			);
		}
	}

	if (els?.tipoActivo) els.tipoActivo.textContent = actual.tipoPerfil || "";
	if (els?.nombreActivo) els.nombreActivo.textContent = actual.nombre || "";
	if (els?.periodoActivo) els.periodoActivo.textContent = actual.periodo || "";
	if (els?.lugarActivo) els.lugarActivo.textContent = obtenerLugar(actual);
	if (els?.disciplinaActiva) {
		els.disciplinaActiva.textContent = actual.disciplinaPrincipal || "";
	}
}

function actualizarEscena(actual, { animar = false } = {}) {
	const imgBN = obtenerImagen(actual);
	const imgColor = obtenerMiniatura(actual) || imgBN;
	const token = ++estado.transicionToken;

	clearTimeout(timerSalida);
	clearTimeout(timerEntrada);

	if (!els?.imgActiva || !animar) {
		if (els?.imgActiva) {
			els.imgActiva.classList.remove("is-oculta");
			els.imgActiva.src = imgBN;
			els.imgActiva.alt = actual.nombre || "";
		}
		aplicarTextosYColor(actual, imgBN, imgColor);
		return;
	}

	els.imgActiva.classList.add("is-oculta");
	els.infoPrincipal?.classList.add("is-oculta");

	timerSalida = setTimeout(() => {
		if (token !== estado.transicionToken || !els?.imgActiva) return;

		els.imgActiva.src = imgBN;
		els.imgActiva.alt = actual.nombre || "";
		aplicarTextosYColor(actual, imgBN, imgColor);

		const mostrar = () => {
			if (token !== estado.transicionToken || !els?.imgActiva) return;
			requestAnimationFrame(() => {
				els.imgActiva?.classList.remove("is-oculta");
				els.infoPrincipal?.classList.remove("is-oculta");
			});
		};

		if (typeof els.imgActiva.decode === "function" && els.imgActiva.complete) {
			els.imgActiva.decode().then(mostrar, mostrar);
		} else if (els.imgActiva.complete) {
			mostrar();
		} else {
			els.imgActiva.addEventListener("load", mostrar, { once: true });
			els.imgActiva.addEventListener("error", mostrar, { once: true });
			timerEntrada = setTimeout(mostrar, DURACION_TRANSICION_MS);
		}
	}, 200);
}

function render({ animar = false } = {}) {
	const resultados = getResultados();
	const total = resultados.length;

	actualizarEstadoSinResultados(total);

	if (total === 0) {
		estado.indiceActivo = 0;
		renderMiniaturas([], 0);
		renderRegla(0, 0);
		limpiarCamposActivos();
		return;
	}

	if (estado.indiceActivo >= total) {
		estado.indiceActivo = 0;
	} else if (estado.indiceActivo < 0) {
		estado.indiceActivo = total - 1;
	}

	const actual = resultados[estado.indiceActivo];

	actualizarEscena(actual, { animar });
	renderMiniaturas(resultados, estado.indiceActivo);
	renderRegla(total, estado.indiceActivo);
}

function irAPerfil(nuevoIndice, { animar = true } = {}) {
	const total = getResultados().length;
	if (total === 0) return;

	estado.indiceActivo = ((nuevoIndice % total) + total) % total;
	render({ animar });
}

function detenerAutoAvance() {
	clearInterval(timerAuto);
	timerAuto = null;
}

function iniciarAutoAvance() {
	detenerAutoAvance();
	if (estado.pausadoPorHover) return;

	timerAuto = setInterval(() => {
		if (estado.pausadoPorHover) return;
		const total = getResultados().length;
		if (total > 1) {
			irAPerfil(estado.indiceActivo + 1, { animar: true });
		}
	}, INTERVALO_AUTO_MS);
}

function reiniciarAutoAvance() {
	iniciarAutoAvance();
}

function vincularEventos() {
	if (els?.buscar) {
		els.buscar.addEventListener("input", e => {
			estado.texto = e.target.value;
			estado.indiceActivo = 0;
			render({ animar: true });
			reiniciarAutoAvance();
		});
	}

	if (els?.disciplina) {
		els.disciplina.addEventListener("change", e => {
			estado.disciplinas = e.target.value;
			estado.indiceActivo = 0;
			render({ animar: true });
			reiniciarAutoAvance();
		});
	}

	if (els?.orden) {
		els.orden.addEventListener("change", e => {
			estado.orden = e.target.value;
			estado.indiceActivo = 0;
			render({ animar: true });
			reiniciarAutoAvance();
		});
	}

	if (els?.btnLimpiar) {
		els.btnLimpiar.addEventListener("click", () => {
			estado.texto = "";
			estado.disciplinas = "Todas";
			estado.orden = "nombre-asc";
			estado.indiceActivo = 0;

			if (els.buscar) els.buscar.value = "";
			if (els.disciplina) els.disciplina.value = "Todas";
			if (els.orden) els.orden.value = "nombre-asc";

			render({ animar: true });
			reiniciarAutoAvance();
		});
	}

	if (els?.listaMiniaturas) {
		els.listaMiniaturas.addEventListener("click", e => {
			const btn = e.target.closest(".cientificos-miniatura-btn");
			if (!btn) return;
			const idx = Number(btn.dataset.indice);
			if (!Number.isNaN(idx)) {
				irAPerfil(idx, { animar: true });
				reiniciarAutoAvance();
			}
		});
	}

	if (els?.reglaMarcas) {
		els.reglaMarcas.addEventListener("click", e => {
			const marca = e.target.closest(".cientificos-regla-marca");
			if (!marca) return;
			const idx = Number(marca.dataset.indice);
			if (!Number.isNaN(idx)) {
				irAPerfil(idx, { animar: true });
				reiniciarAutoAvance();
			}
		});
	}

	if (els?.btnPrev) {
		els.btnPrev.addEventListener("click", () => {
			irAPerfil(estado.indiceActivo - 1, { animar: true });
			reiniciarAutoAvance();
		});
	}

	if (els?.btnNext) {
		els.btnNext.addEventListener("click", () => {
			irAPerfil(estado.indiceActivo + 1, { animar: true });
			reiniciarAutoAvance();
		});
	}

	if (els?.seccion) {
		els.seccion.addEventListener("mouseenter", () => {
			estado.pausadoPorHover = true;
			detenerAutoAvance();
		});

		els.seccion.addEventListener("mouseleave", () => {
			estado.pausadoPorHover = false;
			iniciarAutoAvance();
		});
	}
}

function init() {
	const arrancar = () => {
		resolverElementos();
		poblarSelects();
		vincularEventos();
		render({ animar: false });
		iniciarAutoAvance();
	};

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", arrancar, { once: true });
	} else {
		arrancar();
	}
}

export { init as buscadorCientificos, init as initCientificos };