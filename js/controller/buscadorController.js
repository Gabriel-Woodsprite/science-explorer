// js/controller/buscadorController.js
import { fichas } from "../model/datos.js";
import { renderFicha } from "./datosController.js";

const estado = {
	texto: "",
	area: "Todas",
	tipo: "Todos",
	orden: "anio-desc",
};

let els = null;
let debounceId = null;

function resolverElementos() {
	els = {
		buscar: document.querySelector("#nav-buscar-descubrimiento"),
		area: document.querySelector("#nav-filtro-area"),
		tipo: document.querySelector("#nav-filtro-tipo"),
		orden: document.querySelector("#nav-orden-descubrimientos"),
		contador: document.querySelector("#nav-contador-descubrimientos"),
		sinResultados: document.querySelector("#sin-resultados"),
		mensajeSinResultados: document.querySelector("#mensaje-sin-resultados"),
		btnLimpiar: document.querySelector("#btn-limpiar-filtros"),
		contenedor: document.querySelector("#contenedor-fichas"),
	};
}

function poblarSelects() {
	const areas = [...new Set(fichas.map(f => f.area))].sort((a, b) =>
		a.localeCompare(b, "es"),
	);

	const tipos = [...new Set(fichas.map(f => f.tipo))].sort((a, b) => {
		a.localeCompare(b, "es");
	});

	els.area
		.querySelectorAll("option:not([value='Todas'])")
		.forEach(o => o.remove());

	els.tipo
		.querySelectorAll("option:not([value='Todos'])")
		.forEach(o => o.remove());

	areas.forEach(a => {
		const opt = document.createElement("option");
		opt.value = a;
		opt.textContent = a;
		els.area.appendChild(opt);
	});
	tipos.forEach(t => {
		const opt = document.createElement("option");
		opt.value = t;
		opt.textContent = t;
		els.tipo.appendChild(opt);
	});
}

function normalizar(valor) {
	return (valor ?? "").toString().toLowerCase().trim();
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
		// return okTexto;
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
		els.mensajeSinResultados.textContent = "Chaaa, ahí si te fallo ñero";
	}
}

function render() {
	const resultados = getResultados();
	renderFicha(resultados, els.contenedor);
	contador(resultados.length);
	sinResultados(resultados.length);
}

function limpiarFiltros() {
	estado.texto = "";
	estado.area = "Todas";
	estado.tipo = "Todos";
	estado.orden = "anio-desc";

	if (els.buscar) els.buscar.value = "";
	if (els.area) els.area.value = "Todas las áreasss";
	if (els.tipo) els.tipo.value = "Todos los tipos...";
	if (els.orden) els.orden.value = "anio-desc";

	render();
}

function conectarEventos() {
	if (els.buscar) {
		els.buscar.addEventListener("input", e => {
			const valor = e.target.value;
			clearTimeout(debounceId);
			debounceId = setTimeout(() => {
				estado.texto = valor;
				render();
			}, 120);
		});
	}

	if (els.area) {
		els.area.addEventListener("change", e => {
			estado.area = e.target.value;
			render();
		});
	}
	if (els.tipo) {
		els.tipo.addEventListener("change", e => {
			estado.tipo = e.target.value;
			render();
		});
	}
	if (els.orden) {
		els.orden.addEventListener("change", e => {
			estado.orden = e.target.value;
			render();
		});
	}
	if (els.btnLimpiar) {
		els.btnLimpiar.addEventListener("click", limpiarFiltros);
	}
}

function buscador() {
	resolverElementos();
	if (!els.contenedor) return;

	poblarSelects();
	conectarEventos();
	render();
}

export { buscador, limpiarFiltros };
