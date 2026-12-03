import { esFavorito } from "./bitacoraController.js";

function crearFicha(ficha) {
	const tpl = document.getElementById("tpl-ficha-card");
	const nodo = tpl.content.firstElementChild.cloneNode(true);
	const q = sel => nodo.querySelector(sel);

	nodo.dataset.id = ficha.id;
	nodo
		.querySelectorAll(".ficha-btn-detalle, .ficha-btn-favorito")
		.forEach(b => {
			b.dataset.fichaId = ficha.id;
		});

	const titulo = q(".ficha-titulo");
	titulo.textContent = ficha.titulo;
	titulo.id = "ficha-titulo-" + ficha.id;
	nodo.setAttribute("aria-labelledby", titulo.id);

	const img = q(".ficha-imagen");
	// img.src = ficha.imagen || "";
	img.alt = "Imagen de " + ficha.titulo;
	img.addEventListener(
		"error",
		() => {
			img.removeAttribute("src");
			img.classList.add("ficha-imagen--sin-recurso");
		},
		{ once: true },
	);

	// q(".ficha-id").textContent = ficha.id;
	q(".ficha-anio").textContent = ficha.anio;
	q(".ficha-tipo").textContent = ficha.tipo;
	q(".ficha-madurez").textContent = ficha.estadoMadurez;
	q(".ficha-area").textContent = ficha.area;
	q(".ficha-resumen").textContent = ficha.resumen;
	q(".ficha-protagonistas-valor").textContent = ficha.protagonistas.join(", ");

	const ulEtiquetas = q(".ficha-etiquetas");
	if (Array.isArray(ficha.etiquetas) && ficha.etiquetas.length) {
		ficha.etiquetas.forEach(txt => {
			const li = document.createElement("LI");
			li.className = "ficha-etiqueta";
			li.textContent = txt;
			ulEtiquetas.appendChild(li);
		});

		ulEtiquetas.hidden = false;
	}

	const enlace = q(".ficha-fuente-enlace");
	enlace.href = ficha.fuenteURL;
	enlace.textContent = ficha.fuenteTitulo;
	q(".ficha-fecha-consulta").textContent = "Consultado: " + ficha.fechaConsulta;

	const btnFav = nodo.querySelector(".ficha-btn-favorito");
	if (btnFav && esFavorito(ficha.id)) {
		btnFav.setAttribute("aria-pressed", "true");
		btnFav.textContent = "Quitar de Bitácoraaa";
	}

	return nodo;
}

function renderFicha(lista) {
	const cont = document.getElementById("contenedor-fichas");
	const frag = document.createDocumentFragment();

	lista.forEach(f => frag.appendChild(crearFicha(f)));
	cont.replaceChildren(frag);
}

function renderCientifico() {}

function renderHito() {}

export { renderFicha, renderCientifico, renderHito };
