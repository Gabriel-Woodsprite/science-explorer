/*
	+-----------------------------------------------------------------------+
	|       CONTROLADOR DE BÚSQUEDA, PAGINACIÓN Y ANIMACIÓN DE FICHAS      |
	+-----------------------------------------------------------------------+
*/
import { fichas } from "../model/datos.js";
import { renderFicha } from "./datosController.js";

const POR_PAGINA = 6;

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
	const seccionDescubrimientos = document.querySelector("#descubrimientos");
	const paginacion = document.querySelector("#paginacion-fichas");

	let mazo = document.querySelector("#mazo-solitario-fichas");
	if (!mazo && seccionDescubrimientos) {
		mazo = document.createElement("div");
		mazo.id = "mazo-solitario-fichas";
		mazo.className = "mazo-solitario";
		mazo.setAttribute("aria-hidden", "true");
		mazo.innerHTML = `
			<span class="mazo-solitario__carta"></span>
			<span class="mazo-solitario__carta"></span>
			<span class="mazo-solitario__carta"></span>
		`;
		if (paginacion) {
			paginacion.appendChild(mazo);
		} else {
			seccionDescubrimientos.appendChild(mazo);
		}
	}

	els = {
		seccion: seccionDescubrimientos,
		buscar: document.querySelector("#nav-buscar-descubrimiento"),
		area: document.querySelector("#nav-filtro-area"),
		tipo: document.querySelector("#nav-filtro-tipo"),
		orden: document.querySelector("#nav-orden-descubrimientos"),
		contador: document.querySelector("#nav-contador-descubrimientos"),
		sinResultados: document.querySelector("#sin-resultados"),
		mensajeSinResultados: document.querySelector("#mensaje-sin-resultados"),
		btnLimpiar: document.querySelector("#btn-limpiar-filtros"),
		contenedor: document.querySelector("#contenedor-fichas"),
		paginacion,
		btnAnterior: document.querySelector("#btn-pagina-anterior"),
		btnSiguiente: document.querySelector("#btn-pagina-siguiente"),
		indicadorPagina: document.querySelector("#indicador-pagina"),
		mazo,
	};
}

function poblarSelects() {
	const areas = [...new Set(fichas.map((f) => f.area))].sort((a, b) =>
		a.localeCompare(b, "es")
	);
	const tipos = [...new Set(fichas.map((f) => f.tipo))].sort((a, b) =>
		a.localeCompare(b, "es")
	);

	if (els.area) {
		els.area
			.querySelectorAll("option:not([value='Todas'])")
			.forEach((o) => o.remove());
		areas.forEach((a) => {
			const opt = document.createElement("option");
			opt.value = a;
			opt.textContent = a;
			els.area.appendChild(opt);
		});
	}

	if (els.tipo) {
		els.tipo
			.querySelectorAll("option:not([value='Todos'])")
			.forEach((o) => o.remove());
		tipos.forEach((t) => {
			const opt = document.createElement("option");
			opt.value = t;
			opt.textContent = t;
			els.tipo.appendChild(opt);
		});
	}
}

function normalizar(valor) {
	return (valor ?? "").toString().toLowerCase().trim();
}

function comparador(ficha, texto) {
	if (!texto) return true;
	const t = normalizar(texto);
	const enTitulo = normalizar(ficha.titulo).includes(t);
	const enProtagonistas = (ficha.protagonistas ?? []).some((p) =>
		normalizar(p).includes(t)
	);
	const enEtiquetas = (ficha.etiquetas ?? []).some((e) =>
		normalizar(e).includes(t)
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
	const filtradas = fichas.filter((f) => {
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
	if (n === 0 && els.mensajeSinResultados) {
		els.mensajeSinResultados.textContent =
			"No se encontraron descubrimientos con los filtros o búsqueda actuales.";
	}
}

function actualizarPaginacion(total, totalPaginas) {
	if (!els.paginacion) return;
	const mostrarPaginacion = total > POR_PAGINA;
	els.paginacion.hidden = !mostrarPaginacion;

	// Asegura que el mazo quede abajo a la derecha de la sección aunque no haya paginación
	if (els.mazo && els.seccion) {
		if (mostrarPaginacion && els.paginacion) {
			els.mazo.style.position = "absolute";
			els.mazo.style.right = "0";
			els.mazo.style.bottom = "";
			els.mazo.style.top = "50%";
			els.mazo.style.transform = "translateY(-50%)";
			if (els.mazo.parentElement !== els.paginacion) {
				els.paginacion.appendChild(els.mazo);
			}
		} else {
			els.mazo.style.position = "static";
			els.mazo.style.alignSelf = "flex-end";
			els.mazo.style.marginTop = "var(--espacio-md)";
			els.mazo.style.transform = "none";
			if (els.mazo.parentElement !== els.seccion) {
				els.seccion.appendChild(els.mazo);
			}
		}
	}

	if (els.indicadorPagina) {
		els.indicadorPagina.textContent = `Página ${estado.pagina + 1} de ${totalPaginas}`;
	}
	if (els.btnAnterior) {
		els.btnAnterior.disabled = estado.pagina <= 0;
	}
	if (els.btnSiguiente) {
		els.btnSiguiente.disabled = estado.pagina >= totalPaginas - 1;
	}
}

function pulsarMazoSolitario() {
	if (!els?.mazo || prefiereMovimientoReducido()) return;
	els.mazo.classList.remove("is-repartiendo");
	void els.mazo.offsetWidth;
	els.mazo.classList.add("is-repartiendo");
	setTimeout(() => {
		els?.mazo?.classList.remove("is-repartiendo");
	}, 450);
}

function animarDesdeMazoSolitario() {
	if (!els?.contenedor || prefiereMovimientoReducido()) return;

	const tarjetas = Array.from(
		els.contenedor.querySelectorAll(".ficha-descubrimiento")
	);
	if (!tarjetas.length) return;

	pulsarMazoSolitario();

	const mazoRect = els.mazo?.getBoundingClientRect();
	const destinoFallbackX = (window.innerWidth || 1024) - 48;
	const destinoFallbackY =
		(els.paginacion?.getBoundingClientRect().top ?? window.innerHeight - 60);

	const origenX = mazoRect ? mazoRect.left + mazoRect.width / 2 : destinoFallbackX;
	const origenY = mazoRect ? mazoRect.top + mazoRect.height / 2 : destinoFallbackY;

	tarjetas.forEach((tarjeta, idx) => {
		tarjeta.classList.remove(
			"is-ficha-entrando",
			"is-ficha-visible",
			"is-mazo-animando"
		);

		const rect = tarjeta.getBoundingClientRect();
		const dx = Math.round(origenX - (rect.left + rect.width / 2));
		const dy = Math.round(origenY - (rect.top + rect.height / 2));
		const rotacion = idx % 2 === 0 ? "5deg" : "-5deg";

		tarjeta.style.setProperty("--mazo-dx", `${dx}px`);
		tarjeta.style.setProperty("--mazo-dy", `${dy}px`);
		tarjeta.style.setProperty("--mazo-rot", rotacion);
		tarjeta.style.setProperty("--mazo-retraso", `${idx * 65}ms`);
		tarjeta.style.setProperty("--ficha-idx", String(idx));
		tarjeta.classList.add("is-mazo-origen");
	});

	window.requestAnimationFrame(() => {
		window.requestAnimationFrame(() => {
			tarjetas.forEach((tarjeta) => {
				tarjeta.classList.remove("is-mazo-origen");
				tarjeta.classList.add("is-mazo-animando");
			});
		});
	});
}

function animarLlegadaPorScroll(direccion = "abajo") {
	if (!els?.contenedor || prefiereMovimientoReducido()) return;

	const tarjetas = Array.from(
		els.contenedor.querySelectorAll(".ficha-descubrimiento")
	);
	if (!tarjetas.length) return;

	const esSubida = direccion === "arriba";
	const total = tarjetas.length;

	tarjetas.forEach((tarjeta, idx) => {
		tarjeta.classList.remove("is-mazo-origen", "is-mazo-animando", "is-ficha-visible");
		const ordenRelativo = esSubida ? total - 1 - idx : idx;
		const retrasoMs = 140 + ordenRelativo * 55;

		tarjeta.style.setProperty("--ficha-y-inicio", esSubida ? "-26px" : "26px");
		tarjeta.style.setProperty("--ficha-retraso", `${retrasoMs}ms`);
		tarjeta.classList.add("is-ficha-entrando");
	});

	window.requestAnimationFrame(() => {
		window.requestAnimationFrame(() => {
			tarjetas.forEach((tarjeta) => {
				tarjeta.classList.add("is-ficha-visible");
			});
		});
	});
}

function render(resetearPagina = true, modoAnimacion = "mazo") {
	if (resetearPagina) {
		estado.pagina = 0;
	}

	const resultados = getResultados();
	const total = resultados.length;
	const totalPaginas = Math.max(1, Math.ceil(total / POR_PAGINA));

	if (estado.pagina >= totalPaginas) {
		estado.pagina = totalPaginas - 1;
	}

	const inicio = estado.pagina * POR_PAGINA;
	const recorte = resultados.slice(inicio, inicio + POR_PAGINA);

	contador(total);
	sinResultados(total);
	actualizarPaginacion(total, totalPaginas);

	if (els.contenedor) {
		renderFicha(recorte, els.contenedor);
		if (modoAnimacion === "scroll") {
			animarLlegadaPorScroll(estado.direccionScroll);
		} else if (modoAnimacion === "mazo") {
			animarDesdeMazoSolitario();
		}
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

	render(true, "mazo");
}

function observarScrollYBotonesSeccion() {
	const scroller = document.querySelector("main");

	const dispararSiEntraDescubrimientos = (direccion) => {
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
				if (actual > ultimoScrollTopMain + 2) {
					estado.direccionScroll = "abajo";
				} else if (actual < ultimoScrollTopMain - 2) {
					estado.direccionScroll = "arriba";
				}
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
			{ passive: true }
		);
	}

	document.addEventListener("click", (e) => {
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
		const destinoAbs = scroller.scrollTop + (destinoRect.top - scrollerRect.top);
		const dir = destinoAbs >= scroller.scrollTop ? "abajo" : "arriba";

		if (idDestino === "descubrimientos") {
			estado.direccionScroll = dir;
			setTimeout(() => {
				animarLlegadaPorScroll(dir);
			}, 380);
		} else {
			setTimeout(() => {
				dispararSiEntraDescubrimientos(dir);
			}, 380);
		}
	});
}

function vincularEventos() {
	if (els.buscar) {
		els.buscar.addEventListener("input", (e) => {
			estado.texto = e.target.value;
			clearTimeout(debounceId);
			debounceId = setTimeout(() => {
				render(true, "mazo");
			}, 120);
		});
	}

	if (els.area) {
		els.area.addEventListener("change", (e) => {
			estado.area = e.target.value;
			render(true, "mazo");
		});
	}

	if (els.tipo) {
		els.tipo.addEventListener("change", (e) => {
			estado.tipo = e.target.value;
			render(true, "mazo");
		});
	}

	if (els.orden) {
		els.orden.addEventListener("change", (e) => {
			estado.orden = e.target.value;
			render(true, "mazo");
		});
	}

	if (els.btnLimpiar) {
		els.btnLimpiar.addEventListener("click", limpiarFiltros);
	}

	if (els.btnAnterior) {
		els.btnAnterior.addEventListener("click", () => {
			if (estado.pagina > 0) {
				estado.pagina -= 1;
				render(false, "mazo");
			}
		});
	}

	if (els.btnSiguiente) {
		els.btnSiguiente.addEventListener("click", () => {
			const totalPaginas = Math.max(
				1,
				Math.ceil(getResultados().length / POR_PAGINA)
			);
			if (estado.pagina < totalPaginas - 1) {
				estado.pagina += 1;
				render(false, "mazo");
			}
		});
	}
}

function init() {
	resolverElementos();
	poblarSelects();
	vincularEventos();
	observarScrollYBotonesSeccion();
	render(true, "scroll");
}

export { init as buscador };