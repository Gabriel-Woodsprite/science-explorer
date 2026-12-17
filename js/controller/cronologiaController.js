// js/controller/cronologiaController.js
import { hitos, fichas } from "../model/datos.js";
import { initDualRangePeriodo } from "./dualRangePeriod.js";

const estado = {
	area: "Todas",
	anioDesde: null,
	anioHasta: null,
	anioActivo: null,
	hitoActivoIdx: 0,
};

/* Configuración geométrica del dial */
const DIAL = {
	pasoGrados: 15, // separación angular entre años
	visiblesPorLado: 3, // años visibles arriba y abajo del activo
	escalaActivo: 1.7, // tamaño del año activo
	factorRadio: 0.78, // radio = alto del contenedor * factor
	factorXActivo: 0.4, // posición horizontal del activo (fracción del ancho)
	pausaRueda: 220, // ms entre pasos de la rueda del mouse
};

let els = null;
let rangoAPI = null;
let claveAnios = ""; // para reutilizar nodos y permitir animación
let ultimaRueda = 0;

const AREA_POR_FICHA = new Map(
	Array.isArray(fichas) ? fichas.map(f => [f.id, f.area]) : [],
);

function resolverElementos() {
	els = {
		seccion: document.querySelector("#cronologia"),
		area: document.querySelector("#nav-filtro-cronologia-area"),
		contador: document.querySelector("#nav-contador-cronologia"),
		sinResultados: document.querySelector("#cronologia-sin-resultados"),
		mensajeSinResultados: document.querySelector("#mensaje-sin-cronologia"),
		btnLimpiar: document.querySelector("#btn-limpiar-filtros-cronologia"),
		contenedor: document.querySelector("#contenedor-cronologia"),
		arco: document.querySelector("#cronologia-arco"),
		detalleAnio: document.querySelector("#cronologia-detalle-anio"),
		detallePeriodo: document.querySelector("#cronologia-detalle-periodo"),
		hitosDelAnio: document.querySelector("#cronologia-hitos-del-anio"),
		areaTexto: document.querySelector("#cronologia-area"),
		tituloTexto: document.querySelector("#cronologia-titulo"),
		metaLinea: document.querySelector("#cronologia-meta-linea"),
		metaEtiqueta: document.querySelector("#cronologia-meta-etiqueta"),
		metaValor: document.querySelector("#cronologia-meta-valor"),
		resumenTexto: document.querySelector("#cronologia-resumen"),
		notaTexto: document.querySelector("#cronologia-nota"),
		figura: document.querySelector("#cronologia-figura"),
		img: document.querySelector("#cronologia-img"),
		pieImg: document.querySelector("#cronologia-pie-img"),
	};
}

function areaDeHito(hito) {
	return (
		hito?.area ||
		AREA_POR_FICHA.get(hito?.descubrimientoId) ||
		"Sin clasificar"
	);
}

function obtenerPeriodo(anio) {
	const n = Number(anio);
	if (Number.isNaN(n)) return "";
	if (n < 1950) return "Antes de 1950";
	if (n <= 1999) return "1950-1999";
	if (n <= 2019) return "2000-2019";
	return "2020 en adelante";
}

function poblarSelectAreas() {
	if (!els?.area || !Array.isArray(hitos)) return;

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
	if (!Array.isArray(hitos)) return [];

	const desde =
		estado.anioDesde !== null && estado.anioDesde !== ""
			? Number(estado.anioDesde)
			: null;
	const hasta =
		estado.anioHasta !== null && estado.anioHasta !== ""
			? Number(estado.anioHasta)
			: null;

	return hitos
		.filter(h => {
			const area = areaDeHito(h);
			const anioNum = Number(h.anio);

			const okArea = estado.area === "Todas" || area === estado.area;
			const okDesde =
				desde === null || Number.isNaN(anioNum) || anioNum >= desde;
			const okHasta =
				hasta === null || Number.isNaN(anioNum) || anioNum <= hasta;

			return okArea && okDesde && okHasta;
		})
		.sort((a, b) => Number(a.anio) - Number(b.anio));
}

function agruparPorAnio(lista) {
	const mapa = new Map();
	lista.forEach(hito => {
		const clave = String(hito.anio ?? "S/F");
		if (!mapa.has(clave)) mapa.set(clave, []);
		mapa.get(clave).push(hito);
	});
	return mapa;
}

/*
   Actualiza el fade horizontal del carrusel según el scroll real:
   - Al inicio (scrollLeft === 0) la primera tarjeta no se difumina.
   - Si hay contenido saliendo a la izquierda o derecha, se aplica fade en ese borde.
*/
function actualizarFadeCarrusel() {
	const carrusel = els?.hitosDelAnio;
	if (!carrusel) return;

	const maxScroll = carrusel.scrollWidth - carrusel.clientWidth;
	const tieneDesborde = maxScroll > 4;
	const hayIzquierda = tieneDesborde && carrusel.scrollLeft > 4;
	const hayDerecha = tieneDesborde && carrusel.scrollLeft < maxScroll - 4;

	carrusel.style.setProperty("--fade-izq", hayIzquierda ? "5%" : "0%");
	carrusel.style.setProperty("--fade-der", hayDerecha ? "84%" : "100%");
}

/*
   Coloca los nodos sobre una circunferencia real.
   - El activo queda en el punto más a la derecha del círculo (ángulo 0).
   - Los demás se distribuyen por ángulo y se rotan en dirección radial.
*/
function posicionarNodosArco(nodos, activoIdx) {
	if (!els?.arco || !nodos.length) return;

	const rect = els.arco.getBoundingClientRect();
	const ancho = rect.width || 320;
	const alto = Math.max(rect.height || 340, 240);

	const radio = alto * DIAL.factorRadio;
	const xActivo = Math.max(ancho * DIAL.factorXActivo, 70);
	const cx = xActivo - radio;
	const cy = alto / 2;

	// El CSS dibuja la circunferencia con estas variables
	els.arco.style.setProperty("--arco-izq", `${Math.round(cx - radio)}px`);
	els.arco.style.setProperty("--arco-diametro", `${Math.round(radio * 2)}px`);

	nodos.forEach((nodo, idx) => {
		const delta = idx - activoIdx;
		const distancia = Math.abs(delta);
		const anguloDeg = delta * DIAL.pasoGrados;
		const anguloRad = (anguloDeg * Math.PI) / 180;

		const x = cx + radio * Math.cos(anguloRad);
		const y = cy + radio * Math.sin(anguloRad);
		const esActivo = delta === 0;
		const visible = distancia <= DIAL.visiblesPorLado;
		const escala = esActivo ? DIAL.escalaActivo : 1;
		const opacidad = visible
			? esActivo
				? 1
				: Math.max(0.2, 0.62 - (distancia - 1) * 0.2)
			: 0;

		nodo.classList.toggle("is-activa", esActivo);
		nodo.setAttribute("aria-selected", esActivo ? "true" : "false");
		nodo.tabIndex = visible ? 0 : -1;
		nodo.style.pointerEvents = visible ? "auto" : "none";
		nodo.style.opacity = String(opacidad);
		nodo.style.zIndex = String(20 - distancia);
		nodo.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${anguloDeg}deg) translateY(-50%) scale(${escala})`;
	});
}

function crearNodo(anio) {
	const btn = document.createElement("button");
	btn.type = "button";
	btn.setAttribute("role", "option");
	btn.className = "cronologia-nodo";
	btn.dataset.anio = anio;

	const punto = document.createElement("span");
	punto.className = "cronologia-nodo-punto";
	punto.setAttribute("aria-hidden", "true");

	const textoAnio = document.createElement("span");
	textoAnio.textContent = anio;

	btn.append(punto, textoAnio);
	btn.addEventListener("click", () => {
		if (estado.anioActivo === anio) return;
		estado.anioActivo = anio;
		estado.hitoActivoIdx = 0;
		render();
	});

	return btn;
}

function crearTarjetaHito(item, idx, esActiva) {
	const titulo = item.ficha || item.titulo || "Hito";
	const area = areaDeHito(item);

	const btn = document.createElement("button");
	btn.type = "button";
	btn.setAttribute("role", "tab");
	btn.className = `cronologia-tarjeta-hito${esActiva ? " is-activa" : ""}`;
	btn.setAttribute("aria-selected", esActiva ? "true" : "false");

	const portada = document.createElement("span");
	portada.className = "cronologia-tarjeta-portada";

	if (item.img) {
		const img = document.createElement("img");
		img.className = "cronologia-tarjeta-img";
		img.src = item.img;
		img.alt = "";
		img.loading = "lazy";
		img.decoding = "async";
		portada.appendChild(img);
	}

	const indice = document.createElement("span");
	indice.className = "cronologia-tarjeta-indice";
	indice.textContent = String(idx + 1).padStart(2, "0");
	portada.appendChild(indice);

	const hTitulo = document.createElement("span");
	hTitulo.className = "cronologia-tarjeta-titulo";
	hTitulo.textContent = titulo;

	const sub = document.createElement("span");
	sub.className = "cronologia-tarjeta-sub";
	sub.textContent = area;

	btn.append(portada, hTitulo, sub);
	btn.addEventListener("click", () => {
		estado.hitoActivoIdx = idx;
		render();
		btn.scrollIntoView({
			behavior: "smooth",
			block: "nearest",
			inline: "nearest",
		});
	});

	return btn;
}

function renderFichaActiva(hito, anio) {
	if (!hito) return;

	if (els.detalleAnio) els.detalleAnio.textContent = anio;
	if (els.detallePeriodo) els.detallePeriodo.textContent = obtenerPeriodo(anio);

	if (els.areaTexto) {
		els.areaTexto.textContent = areaDeHito(hito);
	}

	if (els.tituloTexto) {
		els.tituloTexto.textContent = hito.ficha || hito.titulo || "";
	}

	if (els.metaLinea && els.metaEtiqueta && els.metaValor) {
		if (hito.metaEtiqueta && hito.metaValor) {
			els.metaLinea.hidden = false;
			els.metaEtiqueta.textContent = `${hito.metaEtiqueta}: `;
			els.metaValor.textContent = hito.metaValor;
		} else {
			els.metaLinea.hidden = true;
			els.metaEtiqueta.textContent = "";
			els.metaValor.textContent = "";
		}
	}

	if (els.resumenTexto) {
		els.resumenTexto.textContent = hito.resumen || "";
		els.resumenTexto.hidden = !hito.resumen;
	}

	if (els.notaTexto) {
		els.notaTexto.textContent = hito.nota || "";
		els.notaTexto.hidden = !hito.nota;
	}

	if (els.figura && els.img) {
		if (hito.img) {
			els.figura.hidden = false;
			els.img.src = hito.img;
			els.img.alt = hito.ficha || hito.titulo || "";
			if (els.pieImg) {
				els.pieImg.textContent = hito.pieImg || "";
				els.pieImg.hidden = !hito.pieImg;
			}
		} else {
			els.figura.hidden = true;
			els.img.removeAttribute("src");
			if (els.pieImg) els.pieImg.textContent = "";
		}
	}
}

function renderDial(resultados) {
	if (!els?.arco) return;

	const grupos = agruparPorAnio(resultados);
	const anios = Array.from(grupos.keys());

	if (!anios.length) {
		els.arco.replaceChildren();
		claveAnios = "";
		if (els.hitosDelAnio) els.hitosDelAnio.replaceChildren();
		return;
	}

	if (!estado.anioActivo || !grupos.has(estado.anioActivo)) {
		estado.anioActivo = anios[0];
		estado.hitoActivoIdx = 0;
	}

	const activoIdx = Math.max(0, anios.indexOf(estado.anioActivo));
	const clave = anios.join("|");

	/*
	   Si la lista de años no cambió, se reutilizan los botones:
	   así el transform se anima y el dial "gira" en lugar de reconstruirse.
	*/
	if (clave !== claveAnios) {
		const nodosNuevos = anios.map(crearNodo);
		posicionarNodosArco(nodosNuevos, activoIdx); // antes de insertar: sin animación inicial
		els.arco.replaceChildren(...nodosNuevos);
		claveAnios = clave;
	} else {
		const nodos = Array.from(els.arco.querySelectorAll(".cronologia-nodo"));
		posicionarNodosArco(nodos, activoIdx);
	}

	const hitosEnAnio = grupos.get(estado.anioActivo) || [];
	if (estado.hitoActivoIdx >= hitosEnAnio.length) {
		estado.hitoActivoIdx = 0;
	}

	if (els.hitosDelAnio) {
		if (hitosEnAnio.length > 1) {
			const tabsFrag = document.createDocumentFragment();
			hitosEnAnio.forEach((item, i) => {
				tabsFrag.appendChild(
					crearTarjetaHito(item, i, i === estado.hitoActivoIdx),
				);
			});
			els.hitosDelAnio.replaceChildren(tabsFrag);
		} else {
			els.hitosDelAnio.replaceChildren();
		}
		requestAnimationFrame(actualizarFadeCarrusel);
	}

	renderFichaActiva(hitosEnAnio[estado.hitoActivoIdx], estado.anioActivo);
}

function actualizarContador(n) {
	if (!els?.contador) return;
	els.contador.textContent = `${n} hitos`;
}

function sinResultados(n) {
	if (!els?.sinResultados) return;
	const vacio = n === 0;
	els.sinResultados.hidden = !vacio;
	if (els.contenedor) {
		els.contenedor.hidden = vacio;
	}
	if (vacio && els.mensajeSinResultados) {
		els.mensajeSinResultados.textContent =
			"No se encontraron hitos con los filtros seleccionados.";
	}
}

function render() {
	const resultados = getResultados();
	actualizarContador(resultados.length);
	sinResultados(resultados.length);
	renderDial(resultados);
}

function limpiarFiltros() {
	estado.area = "Todas";
	estado.anioDesde = null;
	estado.anioHasta = null;
	estado.anioActivo = null;
	estado.hitoActivoIdx = 0;

	if (els?.area) els.area.value = "Todas";
	if (rangoAPI?.reset) rangoAPI.reset();

	render();
}

/* Cambia de año por desplazamiento relativo (+1 / -1). Devuelve true si cambió. */
function moverAnio(paso) {
	const anios = Array.from(agruparPorAnio(getResultados()).keys());
	if (!anios.length) return false;

	const idxActual = Math.max(0, anios.indexOf(estado.anioActivo));
	const siguiente = Math.max(0, Math.min(anios.length - 1, idxActual + paso));
	if (siguiente === idxActual) return false;

	estado.anioActivo = anios[siguiente];
	estado.hitoActivoIdx = 0;
	render();
	return true;
}

function reposicionar() {
	const anios = Array.from(agruparPorAnio(getResultados()).keys());
	if (!anios.length || !els?.arco) return;
	const activoIdx = Math.max(0, anios.indexOf(estado.anioActivo));
	const nodos = Array.from(els.arco.querySelectorAll(".cronologia-nodo"));
	posicionarNodosArco(nodos, activoIdx);
	actualizarFadeCarrusel();
}

function vincularEventos() {
	if (els?.area) {
		els.area.addEventListener("change", e => {
			estado.area = e.target.value;
			estado.anioActivo = null;
			estado.hitoActivoIdx = 0;
			render();
		});
	}

	if (els?.btnLimpiar) {
		els.btnLimpiar.addEventListener("click", limpiarFiltros);
	}

	if (els?.hitosDelAnio) {
		els.hitosDelAnio.addEventListener("scroll", actualizarFadeCarrusel, {
			passive: true,
		});
	}

	if (els?.arco) {
		els.arco.addEventListener(
			"wheel",
			e => {
				const paso = e.deltaY > 0 ? 1 : -1;
				const anios = Array.from(agruparPorAnio(getResultados()).keys());
				if (!anios.length) return;

				const idxActual = Math.max(0, anios.indexOf(estado.anioActivo));
				const siguiente = idxActual + paso;

				// En los extremos se deja que la página siga haciendo scroll
				if (siguiente < 0 || siguiente > anios.length - 1) return;

				e.preventDefault();

				const ahora = performance.now();
				if (ahora - ultimaRueda < DIAL.pausaRueda) return;
				ultimaRueda = ahora;

				moverAnio(paso);
			},
			{ passive: false },
		);

		els.arco.addEventListener("keydown", e => {
			if (e.key === "ArrowDown" || e.key === "ArrowRight") {
				e.preventDefault();
				moverAnio(1);
			} else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
				e.preventDefault();
				moverAnio(-1);
			}
		});

		// Reposiciona si cambia el tamaño real del contenedor
		if (typeof ResizeObserver !== "undefined") {
			new ResizeObserver(reposicionar).observe(els.arco);
		} else {
			window.addEventListener("resize", reposicionar);
		}
	}
}

function initDualRange() {
	if (!Array.isArray(hitos) || !hitos.length) return;

	const anios = hitos
		.map(h => Number(h.anio))
		.filter(n => !Number.isNaN(n));

	if (!anios.length) return;

	let listo = false;

	rangoAPI = initDualRangePeriodo({
		anios,
		onChange: (desde, hasta) => {
			estado.anioDesde = desde ?? null;
			estado.anioHasta = hasta ?? null;
			estado.anioActivo = null;
			estado.hitoActivoIdx = 0;
			if (listo) render();
		},
	});

	listo = true;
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