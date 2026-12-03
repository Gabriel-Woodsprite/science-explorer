// js/controller/bitacoraController.js
import { fichas } from "../model/datos.js";

const CLAVE_FAVORITOS = "scienceExplorerFavoritos";
const CLAVE_NOTAS = "scienceExplorerNotas";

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
function leerFavoritos() {
	const lista = leerJSON(CLAVE_FAVORITOS, []);
	return Array.isArray(lista) ? lista : [];
}

function guardarFavoritos(lista) {
	escribirJSON(CLAVE_FAVORITOS, lista);
}

function esFavorito(id) {
	return leerFavoritos().includes(id);
}

function alternarFavorito(id) {
	const actuales = leerFavoritos();
	const nuevos = actuales.includes(id)
		? actuales.filter(x => x !== id)
		: [...actuales, id];
	guardarFavoritos(nuevos);
	return nuevos.includes(id);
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
	const notas = leerNotas().filter(n => n.id !== id);
	guardarNotas(notas);
}

function borrarBitacora() {
	localStorage.removeItem(CLAVE_FAVORITOS);
	localStorage.removeItem(CLAVE_NOTAS);
}

// ---------- UI: estado de botones de favorito ----------
function actualizarBotonFavorito(btn, esFav) {
	btn.setAttribute("aria-pressed", String(esFav));
	btn.textContent = esFav ? "Quitar de bitácora" : "Guardar en bitácora";
}

function sincronizarBotonesFavorito(raiz = document) {
	raiz.querySelectorAll(".ficha-btn-favorito").forEach(btn => {
		const id = btn.dataset.fichaId;
		if (id) actualizarBotonFavorito(btn, esFavorito(id));
	});
}

// ---------- Delegación de eventos sobre el contenedor de fichas ----------
function conectarFavoritosBiblioteca() {
	const contenedor = document.getElementById("contenedor-fichas");
	if (!contenedor) return;

	contenedor.addEventListener("click", e => {
		const btn = e.target.closest(".ficha-btn-favorito");
		if (!btn) return;
		const id = btn.dataset.fichaId;
		if (!id) return;
		const esFav = alternarFavorito(id);
		actualizarBotonFavorito(btn, esFav);
		document.dispatchEvent(
			new CustomEvent("favoritos:actualizados", { detail: { id, esFav } }),
		);
	});
}

// ---------- Render de la sección Bitácora ----------
function renderFavoritosBitacora() {
	const cont = document.getElementById("bitacora-favoritos-lista");
	if (!cont) return;
	const ids = leerFavoritos();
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
		art.dataset.id = f.id;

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

// ---------- Delegación de eventos sobre la bitácora ----------
function conectarEventosBitacora() {
	const sec = document.getElementById("bitacora");
	if (!sec) return;

	sec.addEventListener("click", e => {
		const quitar = e.target.closest(".bitacora-btn-quitar");
		if (quitar) {
			alternarFavorito(quitar.dataset.fichaId);
			renderBitacora();
			sincronizarBotonesFavorito();
			return;
		}

		const ver = e.target.closest(".bitacora-btn-ver");
		if (ver) {
			// Reutiliza el modal de detalle de Biblioteca
			document.dispatchEvent(
				new CustomEvent("ficha:abrir-detalle", {
					detail: { id: ver.dataset.fichaId },
				}),
			);
			return;
		}

		const eliminar = e.target.closest(".nota-btn-eliminar");
		if (eliminar) {
			const ok = window.confirm("¿Eliminar esta nota?");
			if (!ok) return;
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
	sincronizarBotonesFavorito();
	renderBitacora();

	document.addEventListener("favoritos:actualizados", () => {
		renderFavoritosBitacora();
	});
}

export {
	initBitacora,
	renderBitacora,
	leerFavoritos,
	esFavorito,
	alternarFavorito,
	crearNota,
	actualizarNota,
	eliminarNota,
	borrarBitacora,
	sincronizarBotonesFavorito,
	CLAVE_FAVORITOS,
	CLAVE_NOTAS,
};
