import { cientificos } from "../model/datos.js";
import { normalizar } from "../utils/utileria.js";
import { renderCientifico } from "./datosController.js";

const estado = {
	texto: "",
	disciplinas: "Todas",
	orden: "nombre-asc",
};

let els = null;

function resolverElementos() {
	const seccionCientificos = document.querySelector("#cientificos");

	els = {
		seccion: seccionCientificos,
		buscar: document.querySelector("#nav-buscar-cientifico"),
		disciplina: document.querySelector("#nav-filtro-disciplina"),
		orden: document.querySelector("#nav-orden-cientificos"),
		sinResultados: document.querySelector("#cientificos-sin-resultados"),
		mensajeSinResultados: document.querySelector("#mensaje-sin-cientificos"),
		contenedor: document.querySelector("#contenedor-cientificos"),
	};
}

function poblarSelects() {
	const disciplinas = [
		...new Set(cientificos.map(c => c.disciplinaPrincipal)),
	].sort((a, b) => a.localeCompare(b, "es"));

	if (els.disciplina) {
		els.disciplina
			.querySelectorAll("option:not([value='Todas'])")
			.forEach(o => o.remove());
		disciplinas.forEach(d => {
			const opt = document.createElement("option");
			opt.value = d;
			opt.textContent = d;
			els.disciplina.appendChild(opt);
		});
	}
}

function comparador(cientifico, texto) {
	if (!texto) return true;
	const t = normalizar(texto);
	const enTitulo = normalizar(cientifico.nombre).includes(t);
	console.log("comparando");

	const enPaisInstitucion = normalizar(cientifico.paisInstitucion).includes(t);

	const enDisciplina = normalizar(cientifico.disciplinaPrincipal).includes(t);

	return enTitulo || enPaisInstitucion || enDisciplina;
}

function ordenarLista(lista, orden) {
	const copia = [...lista];
	switch (orden) {
		case "nombre-desc":
			copia.sort((a, b) => b.nombre.localeCompare(a.nombre, "es"));
			break;
		case "nombre-asc":
		default:
			copia.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
			break;
	}
	return copia;
}

function getResultados() {
	const texto = normalizar(estado.texto);
	const filtradas = cientificos.filter(c => {
		const okTexto = comparador(c, texto);
		const okDisciplina =
			estado.disciplinas === "Todas" ||
			c.disciplinaPrincipal === estado.disciplinas;

		return okTexto && okDisciplina;
	});

	console.log(filtradas);

	return ordenarLista(filtradas, estado.orden);
}

function sinResultados(n) {
	if (!els.sinResultados) return;
	els.sinResultados.hidden = n !== 0;
	if (n === 0 && els.mensajeSinResultados) {
		els.mensajeSinResultados.textContent = "No papito no hay nadien";
	}
}

function render() {
	const resultados = getResultados();
	const total = resultados.length;

	sinResultados(total);

	if (els.contenedor) {
		renderCientifico(resultados, els.contenedor);
	}
}

function vincularEventos() {
	if (els.buscar) {
		els.buscar.addEventListener("input", e => {
			estado.texto = e.target.value;
			render();
		});
	}
	if (els.disciplina) {
		els.disciplina.addEventListener("change", e => {
			estado.disciplinas = e.target.value;
			render();
		});
	}
	if (els.orden) {
		els.orden.addEventListener("change", e => {
			estado.orden = e.target.value;
			render();
		});
	}
}

function init() {
	resolverElementos();
	poblarSelects();
	vincularEventos();
	render();
}

export { init as buscadorCientificos };
