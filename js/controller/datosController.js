import { esFavorito } from "./bitacoraController.js";
const CLAVE_FAVORITOS = "science_explorer_favoritos";

function obtenerFavoritos() {
	try {
		const guardados = JSON.parse(localStorage.getItem(CLAVE_FAVORITOS) || "[]");
		return new Set(Array.isArray(guardados) ? guardados.map(String) : []);
	} catch {
		return new Set();
	}
}

function guardarFavoritos(setFavoritos) {
	try {
		localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify([...setFavoritos]));
	} catch {
		// Ignorar si el almacenamiento está bloqueado
	}
}

function aplicarEstadoFavorito(btn, esFavorito) {
	if (!btn) return;
	btn.setAttribute("aria-pressed", String(esFavorito));
	btn.classList.toggle("is-favorito", esFavorito);
	const texto = esFavorito ? "Quitar de favoritos" : "Guardar en favoritos";
	btn.title = texto;
	btn.setAttribute("aria-label", texto);

	const icono = btn.querySelector(".ficha-corazon-icono");
	if (icono) {
		icono.textContent = esFavorito ? "♥" : "♡";
	} else {
		btn.textContent = esFavorito ? "♥" : "♡";
	}

	const tarjeta = btn.closest(".ficha-descubrimiento");
	if (tarjeta) {
		tarjeta.classList.toggle("is-favorito", esFavorito);
		tarjeta.dataset.favorito = String(esFavorito);
	}
}

function alternarFavorito(fichaId) {
	const id = String(fichaId);
	const favoritos = obtenerFavoritos();
	const nuevoEstado = !favoritos.has(id);

	if (nuevoEstado) {
		favoritos.add(id);
	} else {
		favoritos.delete(id);
	}

	guardarFavoritos(favoritos);

	document
		.querySelectorAll(`.ficha-btn-favorito[data-ficha-id="${CSS.escape(id)}"]`)
		.forEach(btn => aplicarEstadoFavorito(btn, nuevoEstado));

	return nuevoEstado;
}

function vincularEventosContenedor(cont) {
	if (!cont || cont.dataset.favoritosVinculados === "true") return;
	cont.dataset.favoritosVinculados = "true";

	cont.addEventListener("click", e => {
		const btnFav = e.target.closest(".ficha-btn-favorito");
		if (!btnFav) return;
		const fichaId = btnFav.dataset.fichaId;
		if (!fichaId) return;
		alternarFavorito(fichaId);
	});
}

function crearFicha(ficha) {
	const tpl = document.getElementById("tpl-ficha-card");
	if (!tpl?.content?.firstElementChild) {
		throw new Error("No se encontró #tpl-ficha-card en el DOM");
	}
	const nodo = tpl.content.firstElementChild.cloneNode(true);
	const q = sel => nodo.querySelector(sel);

	nodo.dataset.id = ficha.id;
	nodo
		.querySelectorAll(".ficha-btn-detalle, .ficha-btn-favorito")
		.forEach(b => {
			b.dataset.fichaId = ficha.id;
		});

	const btnFavorito = q(".ficha-btn-favorito");
	if (btnFavorito) {
		const esFavorito = obtenerFavoritos().has(String(ficha.id));
		aplicarEstadoFavorito(btnFavorito, esFavorito);
	}

	const titulo = q(".ficha-titulo");
	if (titulo) {
		titulo.textContent = ficha.titulo || "";
		titulo.id = "ficha-titulo-" + ficha.id;
		nodo.setAttribute("aria-labelledby", titulo.id);
	}

	const img = q(".ficha-imagen");
	if (img) {
		if (ficha.imagen) {
			img.src = ficha.imagen;
		}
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
		ficha.etiquetas.forEach(txt => {
			const li = document.createElement("LI");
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

	const btnFav = nodo.querySelector(".ficha-btn-favorito");
	if (btnFav && esFavorito(ficha.id)) {
		btnFav.setAttribute("aria-pressed", "true");
		btnFav.textContent = "Quitar de Bitácoraaa";
	}

	return nodo;
}

function renderFicha(lista, contenedorDestino) {
	const cont =
		contenedorDestino || document.getElementById("contenedor-fichas");
	if (!cont || !Array.isArray(lista)) return;

	vincularEventosContenedor(cont);

	const frag = document.createDocumentFragment();
	lista.forEach(f => {
		try {
			frag.appendChild(crearFicha(f));
		} catch (err) {
			console.error("Error al crear ficha:", f?.id, err);
		}
	});
	cont.replaceChildren(frag);
}

function renderCientifico() {}

function renderHito() {}

export {
	renderFicha,
	renderCientifico,
	renderHito,
	obtenerFavoritos,
	alternarFavorito,
	aplicarEstadoFavorito,
};
