import { fichas } from "../model/datos.js";

function aplicarEstadoFavorito(btn, esFav) {
	if (!btn) return;
	btn.setAttribute("aria-pressed", String(esFav));
	btn.classList.toggle("is-favorito", esFav);
	const texto = esFav ? "Quitar de favoritos" : "Guardar en favoritos";
	btn.title = texto;
	btn.setAttribute("aria-label", texto);

	const icono = btn.querySelector(".ficha-corazon-icono");
	if (icono) icono.textContent = esFav ? "♥" : "♡";
	else btn.textContent = esFav ? "♥" : "♡";

	const tarjeta = btn.closest(".ficha-descubrimiento");
	if (tarjeta) {
		tarjeta.classList.toggle("is-favorito", esFav);
		tarjeta.dataset.favorito = String(esFav);
	}
}

function crearFicha(ficha) {
	const tpl = document.getElementById("tpl-ficha-card");
	if (!tpl?.content?.firstElementChild) {
		console.error("No se encontró #tpl-ficha-card en el DOM");
		return null;
	}
	const nodo = tpl.content.firstElementChild.cloneNode(true);
	const q = sel => nodo.querySelector(sel);

	nodo.dataset.id = ficha.id;
	nodo
		.querySelectorAll(".ficha-btn-detalle, .ficha-btn-favorito")
		.forEach(b => {
			b.dataset.fichaId = ficha.id;
		});

	const titulo = q(".ficha-titulo");
	if (titulo) {
		titulo.textContent = ficha.titulo || "";
		titulo.id = "ficha-titulo-" + ficha.id;
		nodo.setAttribute("aria-labelledby", titulo.id);
	}

	const img = q(".ficha-imagen");
	if (img) {
		if (ficha.imagen) img.src = ficha.imagen;
		img.alt = "Imagen de " + (ficha.titulo || "descubrimiento");
		img.addEventListener(
			"error",
			() => {
				img.removeAttribute("src");
				img.classList.add("ficha-imagen--sin-recurso");
			},
			{ once: true },
		);
	}

	if (q(".ficha-anio")) q(".ficha-anio").textContent = ficha.anio ?? "";
	if (q(".ficha-tipo")) q(".ficha-tipo").textContent = ficha.tipo ?? "";
	if (q(".ficha-madurez"))
		q(".ficha-madurez").textContent = ficha.estadoMadurez ?? "";
	if (q(".ficha-area")) q(".ficha-area").textContent = ficha.area ?? "";
	if (q(".ficha-resumen"))
		q(".ficha-resumen").textContent = ficha.resumen ?? "";
	if (q(".ficha-protagonistas-valor")) {
		q(".ficha-protagonistas-valor").textContent = Array.isArray(
			ficha.protagonistas,
		)
			? ficha.protagonistas.join(", ")
			: (ficha.protagonistas ?? "");
	}

	const ulEtiquetas = q(".ficha-etiquetas");
	if (ulEtiquetas && Array.isArray(ficha.etiquetas) && ficha.etiquetas.length) {
		ulEtiquetas.innerHTML = "";
		ficha.etiquetas.forEach(txt => {
			const li = document.createElement("li");
			li.className = "ficha-etiqueta";
			li.textContent = txt;
			ulEtiquetas.appendChild(li);
		});
		ulEtiquetas.hidden = false;
	}

	const enlace = q(".ficha-fuente-enlace");
	if (enlace) {
		enlace.href = ficha.fuenteURL || "#";
		enlace.textContent = ficha.fuenteTitulo || "";
	}
	if (q(".ficha-fecha-consulta")) {
		q(".ficha-fecha-consulta").textContent = ficha.fechaConsulta
			? "Consultado: " + ficha.fechaConsulta
			: "";
	}

	return nodo;
}

function renderFicha(lista, contenedorDestino, setFavoritos) {
	const cont =
		contenedorDestino || document.getElementById("contenedor-fichas");
	if (!cont || !Array.isArray(lista)) return;

	const frag = document.createDocumentFragment();
	lista.forEach(f => {
		const nodo = crearFicha(f);
		if (!nodo) return;
		const btnFav = nodo.querySelector(".ficha-btn-favorito");
		const esFav = setFavoritos ? setFavoritos.has(String(f.id)) : false;
		aplicarEstadoFavorito(btnFav, esFav);
		frag.appendChild(nodo);
	});
	cont.replaceChildren(frag);
}

function crearCientifico(cientifico) {
	const tpl = document.getElementById("tpl-cientificos-card");
	if (!tpl?.content?.firstElementChild) {
		console.error("No se encontró #tpl-cientificos-card en el DOM");
		return null;
	}

	const nodo = tpl.content.firstElementChild.cloneNode(true);
	const q = sel => nodo.querySelector(sel);

	nodo.dataset.id = cientifico.id ?? "";

	const nombre = q(".cientificos-nombre");
	if (nombre) {
		nombre.textContent = cientifico.nombre || "";
		nombre.id = "cientifico-nombre-" + (cientifico.id ?? "");
		nodo.setAttribute("aria-labelledby", nombre.id);
	}

	if (q(".cientificos-tipoPerfil"))
		q(".cientificos-tipoPerfil").textContent = cientifico.tipoPerfil ?? "";

	if (q(".cientificos-pais-institucion")) {
		q(".cientificos-pais-institucion").textContent =
			cientifico.paisOInstitucion ?? cientifico.paisInstitucion ?? "";
	}

	if (q(".cientificos-disciplina")) {
		q(".cientificos-disciplina").textContent =
			cientifico.disciplinaPrincipal ?? "";
	}

	if (q(".cientificos-disciplina-valor")) {
		q(".cientificos-disciplina-valor").textContent =
			cientifico.disciplinaPrincipal ?? "";
	}

	const img = q(".cientificos-img");
	if (img) {
		if (cientifico.imagen) img.src = cientifico.imagen;
		img.alt = "Imagen de " + (cientifico.nombre || "perfil científico");
		img.addEventListener(
			"error",
			() => {
				img.removeAttribute("src");
				img.classList.add("ficha-img--sin-recurso");
			},
			{ once: true },
		);
	}

	return nodo;
}

function renderCientifico(lista, contenedor) {
	const cont =
		contenedor || document.getElementById("contenedor-cientificos");
	if (!cont || !Array.isArray(lista)) return;

	const frag = document.createDocumentFragment();
	lista.forEach(perfil => {
		const nodo = crearCientifico(perfil);
		if (!nodo) return;
		frag.appendChild(nodo);
	});
	cont.replaceChildren(frag);
}

const AREA_POR_FICHA = new Map(fichas.map(f => [f.id, f.area]));

function crearHito(hito) {
	const tpl = document.getElementById("tpl-cronologia-card");
	if (!tpl?.content?.firstElementChild) {
		console.error("No se encontró #tpl-cronologia-card en el DOM");
		return null;
	}

	const nodo = tpl.content.firstElementChild.cloneNode(true);
	const q = sel => nodo.querySelector(sel);

	nodo.dataset.id = hito.id;
	nodo.dataset.descubrimientoId = hito.descubrimientoId;

	if (q(".cronologia-anio"))
		q(".cronologia-anio").textContent = hito.anio ?? "";

	if (q(".cronologia-area")) {
		const area = AREA_POR_FICHA.get(hito.descubrimientoId) ?? "Sin clasificar";
		q(".cronologia-area").textContent = area;
	}

	if (q(".cronologia-titulo"))
		q(".cronologia-titulo").textContent = hito.ficha ?? "";

	return nodo;
}

function renderHito(lista, contenedorDestino) {
	const cont =
		contenedorDestino || document.getElementById("contenedor-cronologia");
	if (!cont || !Array.isArray(lista)) return;

	const frag = document.createDocumentFragment();
	lista.forEach(h => {
		const nodo = crearHito(h);
		if (!nodo) return;
		frag.appendChild(nodo);
	});
	cont.replaceChildren(frag);
}

export {
	crearFicha,
	renderFicha,
	crearCientifico,
	renderCientifico,
	renderHito,
	crearHito,
	aplicarEstadoFavorito,
};