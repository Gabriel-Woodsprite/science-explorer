// js/controller/bitacoraController.js
import { fichas } from "../model/datos.js";
import { renderFicha } from "./datosController.js";

const CLAVE_FAVORITOS = "science_explorer_favoritos";
const CLAVE_NOTAS = "science_explorer_notas";

// ---------- Persistencia segura ----------
function leerJSON(clave, fallback) {
	try {
		const raw = localStorage.getItem(clave);
		if (!raw) return fallback;
		const parsed = JSON.parse(raw);
		return parsed ?? fallback;
	} catch (err) {
		console.warn(`[bitacora] Datos corruptos en "${clave}"`, err);
		return fallback;
	}
}

function escribirJSON(clave, valor) {
	try {
		localStorage.setItem(clave, JSON.stringify(valor));
	} catch (err) {
		console.error(`[bitacora] No se pudo guardar "${clave}"`, err);
	}
}

// ---------- Favoritos ----------
function obtenerFavoritos() {
	const lista = leerJSON(CLAVE_FAVORITOS, []);
	return new Set(Array.isArray(lista) ? lista.map(String) : []);
}

function guardarFavoritos(setFav) {
	escribirJSON(CLAVE_FAVORITOS, [...setFav]);
}

function esFavorito(id) {
	return obtenerFavoritos().has(String(id));
}

function alternarFavorito(fichaId) {
	const id = String(fichaId);
	const favs = obtenerFavoritos();
	const nuevoEstado = !favs.has(id);
	if (nuevoEstado) favs.add(id);
	else favs.delete(id);
	guardarFavoritos(favs);

	document
		.querySelectorAll(`.ficha-btn-favorito[data-ficha-id="${CSS.escape(id)}"]`)
		.forEach(btn => {
			// Importamos aplicarEstadoFavorito de forma perezosa para no crear ciclo
			import("./datosController.js").then(({ aplicarEstadoFavorito }) => {
				aplicarEstadoFavorito(btn, nuevoEstado);
			});
		});

	document.dispatchEvent(
		new CustomEvent("favoritos:actualizados", {
			detail: { id, esFav: nuevoEstado },
		}),
	);

	return nuevoEstado;
}

// ---------- Notas ----------
function leerNotas() {
	const lista = leerJSON(CLAVE_NOTAS, []);
	return Array.isArray(lista) ? lista : [];
}

function guardarNotas(lista) {
	escribirJSON(CLAVE_NOTAS, lista);
}

function crearNota({ titulo, texto, descubrimientoId }) {
	const notas = leerNotas();
	const nota = {
		id: "nota-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
		titulo: titulo.trim(),
		texto: texto.trim(),
		descubrimientoId: descubrimientoId || null,
		fecha: new Date().toISOString(),
	};
	notas.push(nota);
	guardarNotas(notas);
	return nota;
}

function actualizarNota(id, cambios) {
	const notas = leerNotas();
	const idx = notas.findIndex(n => n.id === id);
	if (idx === -1) return null;
	notas[idx] = { ...notas[idx], ...cambios };
	guardarNotas(notas);
	return notas[idx];
}

function eliminarNota(id) {
	guardarNotas(leerNotas().filter(n => n.id !== id));
}

function borrarBitacora() {
	localStorage.removeItem(CLAVE_FAVORITOS);
	localStorage.removeItem(CLAVE_NOTAS);
}

// ---------- Delegación de favoritos en Biblioteca ----------
function conectarFavoritosBiblioteca() {
	const cont = document.getElementById("contenedor-fichas");
	if (!cont || cont.dataset.favoritosVinculados === "true") return;
	cont.dataset.favoritosVinculados = "true";

	cont.addEventListener("click", e => {
		const btn = e.target.closest(".ficha-btn-favorito");
		if (!btn) return;
		const id = btn.dataset.fichaId;
		if (!id) return;
		alternarFavorito(id);
	});
}

// ---------- Render Bitácora ----------
function renderFavoritosBitacora() {
	const cont = document.getElementById("bitacora-favoritos-lista");
	if (!cont) return;
	const ids = [...obtenerFavoritos()];
	const items = ids.map(id => fichas.find(f => f.id === id)).filter(Boolean);

	cont.replaceChildren();
	if (items.length === 0) {
		const p = document.createElement("p");
		p.className = "bitacora-vacia";
		p.textContent = "Aún no tienes descubrimientos favoritos.";
		cont.appendChild(p);
		return;
	}

	const frag = document.createDocumentFragment();
	items.forEach(f => {
		const art = document.createElement("article");
		art.className = "bitacora-item";

		const h = document.createElement("h3");
		h.textContent = f.titulo;

		const meta = document.createElement("p");
		meta.textContent = `${f.anio} · ${f.area}`;

		const acciones = document.createElement("div");
		acciones.className = "bitacora-item-acciones";

		const ver = document.createElement("button");
		ver.type = "button";
		ver.className = "bitacora-btn-ver";
		ver.dataset.fichaId = f.id;
		ver.textContent = "Ver ficha";

		const quitar = document.createElement("button");
		quitar.type = "button";
		quitar.className = "bitacora-btn-quitar";
		quitar.dataset.fichaId = f.id;
		quitar.textContent = "Quitar";

		acciones.append(ver, quitar);
		art.append(h, meta, acciones);
		frag.appendChild(art);
	});
	cont.appendChild(frag);
}

function renderNotasBitacora() {
	const cont = document.getElementById("bitacora-notas-lista");
	if (!cont) return;
	const notas = [...leerNotas()].sort(
		(a, b) => new Date(b.fecha) - new Date(a.fecha),
	);

	cont.replaceChildren();
	if (notas.length === 0) {
		const p = document.createElement("p");
		p.className = "bitacora-vacia";
		p.textContent = "Aún no tienes notas.";
		cont.appendChild(p);
		return;
	}

	const frag = document.createDocumentFragment();
	notas.forEach(n => {
		const art = document.createElement("article");
		art.className = "nota-item";
		art.dataset.id = n.id;

		const h = document.createElement("h3");
		h.textContent = n.titulo;

		const p = document.createElement("p");
		p.textContent = n.texto;

		const meta = document.createElement("p");
		meta.className = "nota-meta";
		const rel = n.descubrimientoId
			? fichas.find(f => f.id === n.descubrimientoId)
			: null;
		meta.textContent =
			new Date(n.fecha).toLocaleString("es-MX") +
			(rel ? ` · ${rel.titulo}` : "");

		const acciones = document.createElement("div");
		acciones.className = "nota-acciones";

		const editar = document.createElement("button");
		editar.type = "button";
		editar.className = "nota-btn-editar";
		editar.dataset.id = n.id;
		editar.textContent = "Editar";

		const eliminar = document.createElement("button");
		eliminar.type = "button";
		eliminar.className = "nota-btn-eliminar";
		eliminar.dataset.id = n.id;
		eliminar.textContent = "Eliminar";

		acciones.append(editar, eliminar);
		art.append(h, p, meta, acciones);
		frag.appendChild(art);
	});
	cont.appendChild(frag);
}

function renderBitacora() {
	renderFavoritosBitacora();
	renderNotasBitacora();
}

// ---------- Formulario y borrar ----------
function poblarSelectDescubrimientos() {
	const sel = document.getElementById("nota-descubrimiento");
	if (!sel || sel.options.length > 1) return;
	const frag = document.createDocumentFragment();
	[...fichas]
		.sort((a, b) => a.titulo.localeCompare(b.titulo, "es"))
		.forEach(f => {
			const opt = document.createElement("option");
			opt.value = f.id;
			opt.textContent = f.titulo;
			frag.appendChild(opt);
		});
	sel.appendChild(frag);
}

function conectarFormularioNotas() {
	const form = document.getElementById("form-nota");
	if (!form) return;

	form.addEventListener("submit", e => {
		e.preventDefault();
		const titulo = form.titulo.value.trim();
		const texto = form.texto.value.trim();
		const descubrimientoId = form.descubrimientoId.value || null;

		if (titulo.length < 3 || titulo.length > 80) {
			alert("El título debe tener entre 3 y 80 caracteres.");
			return;
		}
		if (texto.length < 10 || texto.length > 500) {
			alert("El texto debe tener entre 10 y 500 caracteres.");
			return;
		}

		crearNota({ titulo, texto, descubrimientoId });
		form.reset();
		renderNotasBitacora();
	});

	const btnBorrar = document.getElementById("btn-borrar-bitacora");
	if (btnBorrar) {
		btnBorrar.addEventListener("click", () => {
			const ok = window.confirm(
				"¿Borrar todos los favoritos y notas? Esta acción no se puede deshacer.",
			);
			if (!ok) return;
			borrarBitacora();
			renderBitacora();
			document.dispatchEvent(new CustomEvent("favoritos:actualizados"));
		});
	}
}

// ---------- Delegación en Bitácora ----------
function conectarEventosBitacora() {
	const sec = document.getElementById("bitacora");
	if (!sec) return;

	sec.addEventListener("click", e => {
		const quitar = e.target.closest(".bitacora-btn-quitar");
		if (quitar) {
			alternarFavorito(quitar.dataset.fichaId);
			renderBitacora();
			return;
		}

		const ver = e.target.closest(".bitacora-btn-ver");
		if (ver) {
			document.dispatchEvent(
				new CustomEvent("ficha:abrir-detalle", {
					detail: { id: ver.dataset.fichaId },
				}),
			);
			return;
		}

		const eliminar = e.target.closest(".nota-btn-eliminar");
		if (eliminar) {
			if (!window.confirm("¿Eliminar esta nota?")) return;
			eliminarNota(eliminar.dataset.id);
			renderBitacora();
			return;
		}

		const editar = e.target.closest(".nota-btn-editar");
		if (editar) {
			document.dispatchEvent(
				new CustomEvent("nota:editar", { detail: { id: editar.dataset.id } }),
			);
		}
	});
}

// ---------- Init ----------
function initBitacora() {
	conectarFavoritosBiblioteca();
	conectarEventosBitacora();
	poblarSelectDescubrimientos();
	conectarFormularioNotas();
	renderBitacora();

	document.addEventListener("favoritos:actualizados", () => {
		renderFavoritosBitacora();
	});

	document.addEventListener("notas:actualizadas", () => {
		renderNotasBitacora();
	});
}

export {
	initBitacora,
	renderBitacora,
	obtenerFavoritos,
	esFavorito,
	alternarFavorito,
	crearNota,
	actualizarNota,
	eliminarNota,
	borrarBitacora,
	renderFicha, // re-export por conveniencia si lo necesitas
	CLAVE_FAVORITOS,
	CLAVE_NOTAS,
};
