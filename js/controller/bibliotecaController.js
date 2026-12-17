// js/controller/buscadorController.js
import { fichas } from "../model/datos.js";
import { renderFicha } from "./datosController.js";
import { obtenerFavoritos } from "./bitacoraController.js";
import { normalizar } from "../utils/utileria.js";

const POR_PAGINA = 10;

const estado = {
	texto: "",
	area: "Todas",
	tipo: "Todos",
	orden: "anio-desc",
	pagina: 0,
	direccionScroll: "abajo",
};

let els = null;
let debounceId = null;
let ultimoScrollTopMain = 0;

function prefiereMovimientoReducido() {
	return (
		window.matchMedia &&
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

function resolverElementos() {
	els = {
		seccion: document.querySelector("#descubrimientos"),
		buscar: document.querySelector("#nav-buscar-descubrimiento"),
		area: document.querySelector("#nav-filtro-area"),
		tipo: document.querySelector("#nav-filtro-tipo"),
		orden: document.querySelector("#nav-orden-descubrimientos"),
		contador: document.querySelector("#nav-contador-descubrimientos"),
		sinResultados: document.querySelector("#sin-resultados"),
		mensajeSinResultados: document.querySelector("#mensaje-sin-resultados"),
		btnLimpiar: document.querySelector("#btn-limpiar-filtros"),
		carrusel: document.querySelector("#biblioteca-carrusel-paginas"),
	};
}

function poblarSelects() {
	const areas = [...new Set(fichas.map(f => f.area))].sort((a, b) =>
		a.localeCompare(b, "es"),
	);
	const tipos = [...new Set(fichas.map(f => f.tipo))].sort((a, b) =>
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

	if (els.tipo) {
		els.tipo
			.querySelectorAll("option:not([value='Todos'])")
			.forEach(o => o.remove());
		tipos.forEach(t => {
			const opt = document.createElement("option");
			opt.value = t;
			opt.textContent = t;
			els.tipo.appendChild(opt);
		});
	}
}

function comparador(ficha, texto) {
	if (!texto) return true;
	const t = normalizar(texto);
	const enTitulo = normalizar(ficha.titulo).includes(t);
	const enProtagonistas = (ficha.protagonistas ?? []).some(p =>
		normalizar(p).includes(t),
	);
	const enEtiquetas = (ficha.etiquetas ?? []).some(e =>
		normalizar(e).includes(t),
	);
	return enTitulo || enProtagonistas || enEtiquetas;
}

function ordenarLista(lista, orden) {
	const copia = [...lista];
	switch (orden) {
		case "anio-asc":
			copia.sort((a, b) => a.anio - b.anio);
			break;
		case "titulo-asc":
			copia.sort((a, b) => a.titulo.localeCompare(b.titulo, "es"));
			break;
		case "anio-desc":
		default:
			copia.sort((a, b) => b.anio - a.anio);
			break;
	}
	return copia;
}

function getResultados() {
	const texto = normalizar(estado.texto);
	const filtradas = fichas.filter(f => {
		const okTexto = comparador(f, texto);
		const okArea = estado.area === "Todas" || f.area === estado.area;
		const okTipo = estado.tipo === "Todos" || f.tipo === estado.tipo;
		return okTexto && okArea && okTipo;
	});
	return ordenarLista(filtradas, estado.orden);
}

function contador(n) {
	if (!els.contador) return;
	els.contador.textContent = `${n}/${fichas.length}`;
}

function sinResultados(n) {
	if (!els.sinResultados) return;
	els.sinResultados.hidden = n !== 0;
	if (els.carrusel) els.carrusel.hidden = n === 0;
	if (n === 0 && els.mensajeSinResultados) {
		els.mensajeSinResultados.textContent =
			"No se encontraron descubrimientos con los filtros o búsqueda actuales.";
	}
}

/* ---------- Pantallas (carrusel lateral) ---------- */

function listaPantallas() {
	return Array.from(
		els?.carrusel?.querySelectorAll(".biblioteca-pagina-pantalla") ?? [],
	);
}

/* Distancia entre pantallas consecutivas (ancho + separación) */
function pasoEntrePantallas() {
	const lista = listaPantallas();
	if (lista.length > 1) return lista[1].offsetLeft - lista[0].offsetLeft;
	return els?.carrusel?.clientWidth || 1;
}

function irAPantalla(indice, comportamiento = "smooth") {
	const lista = listaPantallas();
	if (!lista.length || !els?.carrusel) return;

	const i = Math.max(0, Math.min(lista.length - 1, indice));
	estado.pagina = i;
	els.carrusel.scrollTo({ left: lista[i].offsetLeft, behavior: comportamiento });
}

function actualizarFadeCarrusel() {
	if (!els?.carrusel) return;
	const maxScroll = els.carrusel.scrollWidth - els.carrusel.clientWidth;
	const tieneDesborde = maxScroll > 4;
	const hayIzquierda = tieneDesborde && els.carrusel.scrollLeft > 4;
	const hayDerecha = tieneDesborde && els.carrusel.scrollLeft < maxScroll - 4;

	els.carrusel.style.setProperty("--fade-izq", hayIzquierda ? "4%" : "0%");
	els.carrusel.style.setProperty("--fade-der", hayDerecha ? "92%" : "100%");
}

function animarLlegadaPorScroll(direccion = "abajo") {
	if (!els?.carrusel || prefiereMovimientoReducido()) return;
	const tarjetas = Array.from(
		els.carrusel.querySelectorAll(".ficha-descubrimiento"),
	);
	if (!tarjetas.length) return;

	const esSubida = direccion === "arriba";
	const total = tarjetas.length;

	tarjetas.forEach((tarjeta, idx) => {
		tarjeta.classList.remove(
			"is-mazo-origen",
			"is-mazo-animando",
			"is-ficha-visible",
		);
		const ordenRelativo = esSubida ? total - 1 - idx : idx;
		const retrasoMs = 110 + ordenRelativo * 35;

		tarjeta.style.setProperty("--ficha-y-inicio", esSubida ? "-22px" : "22px");
		tarjeta.style.setProperty("--ficha-retraso", `${retrasoMs}ms`);
		tarjeta.classList.add("is-ficha-entrando");
	});

	window.requestAnimationFrame(() => {
		window.requestAnimationFrame(() => {
			tarjetas.forEach(tarjeta => {
				tarjeta.classList.add("is-ficha-visible");
			});
		});
	});
}

/* ---------- Visor de imagen ampliada ---------- */

let visor = null;
let disparadorVisor = null;

function crearVisor() {
	const dialogo = document.createElement("dialog");
	dialogo.id = "visor-imagen";
	dialogo.setAttribute("aria-label", "Imagen ampliada");

	const figura = document.createElement("figure");
	figura.className = "visor-figura";

	const img = document.createElement("img");
	img.className = "visor-img";
	img.alt = "";

	const pie = document.createElement("figcaption");
	pie.className = "visor-pie";

	const titulo = document.createElement("p");
	titulo.className = "visor-titulo";

	const cerrar = document.createElement("button");
	cerrar.type = "button";
	cerrar.className = "visor-cerrar";
	cerrar.setAttribute("aria-label", "Cerrar imagen ampliada");
	cerrar.innerHTML = `<span aria-hidden="true">×</span>`;

	pie.append(titulo, cerrar);
	figura.append(img, pie);
	dialogo.appendChild(figura);
	document.body.appendChild(dialogo);

	cerrar.addEventListener("click", () => dialogo.close());

	// Clic fuera de la imagen (sobre el fondo) cierra el visor
	dialogo.addEventListener("click", e => {
		if (e.target === dialogo) dialogo.close();
	});

	// Al cerrar (Escape, botón o fondo) el foco vuelve a la imagen de origen
	dialogo.addEventListener("close", () => {
		img.removeAttribute("src");
		disparadorVisor?.focus({ preventScroll: true });
		disparadorVisor = null;
	});

	return { dialogo, img, titulo, cerrar };
}

function abrirVisor(imgOrigen) {
	const src = imgOrigen?.currentSrc || imgOrigen?.getAttribute("src");
	if (!src) return;

	if (!visor) visor = crearVisor();

	const tarjeta = imgOrigen.closest(".ficha-descubrimiento");
	const tituloFicha =
		tarjeta?.querySelector(".ficha-titulo")?.textContent?.trim() || "";

	disparadorVisor = imgOrigen;
	visor.img.src = src;
	visor.img.alt = imgOrigen.alt || tituloFicha;
	visor.titulo.textContent = tituloFicha;

	if (!visor.dialogo.open) visor.dialogo.showModal();
	visor.cerrar.focus({ preventScroll: true });
}

/* Hace accesibles (teclado + lector de pantalla) las imágenes con recurso */
function prepararImagenesExpandibles() {
	els?.carrusel?.querySelectorAll(".ficha-imagen").forEach(img => {
		if (!img.getAttribute("src")) return;
		const titulo = img
			.closest(".ficha-descubrimiento")
			?.querySelector(".ficha-titulo")
			?.textContent?.trim();
		img.setAttribute("role", "button");
		img.tabIndex = 0;
		img.setAttribute(
			"aria-label",
			titulo ? `Ampliar imagen: ${titulo}` : "Ampliar imagen",
		);
	});
}

/* ---------- Construcción del mosaico ---------- */

function construirPantallasGaleria(resultados) {
	if (!els?.carrusel) return;

	const favoritos = obtenerFavoritos();
	const totalPaginas = Math.max(1, Math.ceil(resultados.length / POR_PAGINA));
	const pantallas = [];

	for (let p = 0; p < totalPaginas; p += 1) {
		const inicio = p * POR_PAGINA;
		const lote = resultados.slice(inicio, inicio + POR_PAGINA);

		const seccionPantalla = document.createElement("div");
		seccionPantalla.className = "biblioteca-pagina-pantalla";
		seccionPantalla.dataset.pagina = String(p);

		const grid = document.createElement("div");
		grid.className = "contenedor-fichas";
		renderFicha(lote, grid, favoritos);

		seccionPantalla.appendChild(grid);
		pantallas.push(seccionPantalla);
	}

	els.carrusel.replaceChildren(...pantallas);
	prepararImagenesExpandibles();
	requestAnimationFrame(actualizarFadeCarrusel);
}

function render(resetearPagina = true, modoAnimacion = "scroll") {
	if (resetearPagina) estado.pagina = 0;

	const resultados = getResultados();
	const total = resultados.length;
	const totalPaginas = Math.max(1, Math.ceil(total / POR_PAGINA));

	if (estado.pagina >= totalPaginas) estado.pagina = totalPaginas - 1;

	contador(total);
	sinResultados(total);

	if (els.carrusel && total > 0) {
		construirPantallasGaleria(resultados);
		els.carrusel.scrollLeft = 0;

		if (modoAnimacion === "scroll") {
			animarLlegadaPorScroll(estado.direccionScroll);
		}
	} else if (els.carrusel) {
		els.carrusel.replaceChildren();
	}
}

function limpiarFiltros() {
	estado.texto = "";
	estado.area = "Todas";
	estado.tipo = "Todos";
	estado.orden = "anio-desc";
	estado.pagina = 0;

	if (els.buscar) els.buscar.value = "";
	if (els.area) els.area.value = "Todas";
	if (els.tipo) els.tipo.value = "Todos";
	if (els.orden) els.orden.value = "anio-desc";

	render(true, "scroll");
}

/*
   Abre una ficha desde otra sección (p. ej. Línea del tiempo).
   Restablece filtros, salta a la pantalla donde está la ficha y
   pulsa su botón "Ver ficha completa" para reutilizar el modal existente.
*/
function abrirFichaPorId(id) {
	if (id === undefined || id === null || !els) return;

	estado.texto = "";
	estado.area = "Todas";
	estado.tipo = "Todos";
	estado.orden = "anio-desc";

	if (els.buscar) els.buscar.value = "";
	if (els.area) els.area.value = "Todas";
	if (els.tipo) els.tipo.value = "Todos";
	if (els.orden) els.orden.value = "anio-desc";

	const posicion = getResultados().findIndex(f => String(f.id) === String(id));
	if (posicion === -1) return;

	render(true, "ninguna");
	irAPantalla(Math.floor(posicion / POR_PAGINA), "instant");

	const btnDetalle = Array.from(
		els.carrusel?.querySelectorAll(".ficha-btn-detalle") ?? [],
	).find(b => b.dataset.fichaId === String(id));
	if (!btnDetalle) return;

	setTimeout(() => btnDetalle.click(), 400);
}

function observarScrollYBotonesSeccion() {
	const scroller = document.querySelector("main");

	const dispararSiEntraDescubrimientos = direccion => {
		if (!els?.seccion) return;
		const rect = els.seccion.getBoundingClientRect();
		const altoVisible = window.innerHeight || 800;
		const estaVisible = rect.top < altoVisible * 0.75 && rect.bottom > 120;
		if (estaVisible) {
			estado.direccionScroll = direccion;
			animarLlegadaPorScroll(direccion);
		}
	};

	if (scroller) {
		ultimoScrollTopMain = scroller.scrollTop;
		let entrandoPrevio = false;

		scroller.addEventListener(
			"scroll",
			() => {
				const actual = scroller.scrollTop;
				if (actual > ultimoScrollTopMain + 2) estado.direccionScroll = "abajo";
				else if (actual < ultimoScrollTopMain - 2)
					estado.direccionScroll = "arriba";
				ultimoScrollTopMain = actual;

				if (!els?.seccion) return;
				const rect = els.seccion.getBoundingClientRect();
				const altoVisible = scroller.clientHeight || window.innerHeight;
				const ahoraVisible = rect.top < altoVisible * 0.7 && rect.bottom > 140;

				if (ahoraVisible && !entrandoPrevio) {
					animarLlegadaPorScroll(estado.direccionScroll);
				}
				entrandoPrevio = ahoraVisible;
			},
			{ passive: true },
		);
	}

	document.addEventListener("click", e => {
		const enlace = e.target.closest("a[href^='#'], [data-nav-seccion]");
		if (!enlace || !scroller) return;

		const idDestino = (
			enlace.dataset.navSeccion ||
			enlace.getAttribute("href") ||
			""
		).replace(/^#/, "");
		if (!idDestino) return;

		const destinoEl = document.getElementById(idDestino);
		if (!destinoEl) return;

		const scrollerRect = scroller.getBoundingClientRect();
		const destinoRect = destinoEl.getBoundingClientRect();
		const destinoAbs =
			scroller.scrollTop + (destinoRect.top - scrollerRect.top);
		const dir = destinoAbs >= scroller.scrollTop ? "abajo" : "arriba";

		if (idDestino === "descubrimientos") {
			estado.direccionScroll = dir;
			setTimeout(() => animarLlegadaPorScroll(dir), 380);
		} else {
			setTimeout(() => dispararSiEntraDescubrimientos(dir), 380);
		}
	});
}

function vincularEventos() {
	if (els.buscar) {
		els.buscar.addEventListener("input", e => {
			estado.texto = e.target.value;
			clearTimeout(debounceId);
			debounceId = setTimeout(() => render(true, "scroll"), 120);
		});
	}

	if (els.area) {
		els.area.addEventListener("change", e => {
			estado.area = e.target.value;
			render(true, "scroll");
		});
	}

	if (els.tipo) {
		els.tipo.addEventListener("change", e => {
			estado.tipo = e.target.value;
			render(true, "scroll");
		});
	}

	if (els.orden) {
		els.orden.addEventListener("change", e => {
			estado.orden = e.target.value;
			render(true, "scroll");
		});
	}

	if (els.btnLimpiar) els.btnLimpiar.addEventListener("click", limpiarFiltros);

	if (els.carrusel) {
		els.carrusel.addEventListener(
			"scroll",
			() => {
				actualizarFadeCarrusel();

				const totalPantallas = Math.max(1, listaPantallas().length);
				const paso = pasoEntrePantallas() || 1;
				const paginaActual = Math.max(
					0,
					Math.min(
						totalPantallas - 1,
						Math.round(els.carrusel.scrollLeft / paso),
					),
				);

				if (paginaActual !== estado.pagina) {
					estado.pagina = paginaActual;
				}
			},
			{ passive: true },
		);

		if (typeof ResizeObserver !== "undefined") {
			new ResizeObserver(() => {
				actualizarFadeCarrusel();
				const lista = listaPantallas();
				if (lista[estado.pagina]) {
					els.carrusel.scrollTo({
						left: lista[estado.pagina].offsetLeft,
						behavior: "instant",
					});
				}
			}).observe(els.carrusel);
		}
	}

	if (els.carrusel) {
		els.carrusel.addEventListener("click", e => {
			const img = e.target.closest(".ficha-imagen[role='button']");
			if (img) abrirVisor(img);
		});

		els.carrusel.addEventListener("keydown", e => {
			if (e.key !== "Enter" && e.key !== " ") return;
			const img = e.target.closest(".ficha-imagen[role='button']");
			if (!img) return;
			e.preventDefault();
			abrirVisor(img);
		});
	}

	document.addEventListener("favoritos:actualizados", () => {
		const favs = obtenerFavoritos();
		document.querySelectorAll(".ficha-btn-favorito").forEach(btn => {
			const id = btn.dataset.fichaId;
			if (!id) return;
			const esFav = favs.has(String(id));
			btn.setAttribute("aria-pressed", String(esFav));
			btn.classList.toggle("is-favorito", esFav);
			const icono = btn.querySelector(".ficha-corazon-icono");
			if (icono) icono.textContent = esFav ? "♥" : "♡";
		});
	});

	document.addEventListener("cronologia:abrir-ficha", e => {
		abrirFichaPorId(e.detail?.id);
	});
}

function init() {
	resolverElementos();
	poblarSelects();
	vincularEventos();
	observarScrollYBotonesSeccion();
	render(true, "scroll");
}

export { init as buscadorBiblioteca };