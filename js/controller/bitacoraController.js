// js/controller/bitacoraController.js
import { fichas } from "../model/datos.js";
import { renderFicha } from "./datosController.js";
import { normalizar } from "../utils/utileria.js";

const CLAVE_FAVORITOS = "scienceExplorerFavoritos";
const CLAVE_NOTAS = "scienceExplorerNotas";

// Claves usadas antes: se migran para no perder los datos existentes
const CLAVES_ANTERIORES = [
	["science_explorer_favoritos", CLAVE_FAVORITOS],
	["science_explorer_notas", CLAVE_NOTAS],
];

const LIMITES = { tituloMin: 3, tituloMax: 80, textoMin: 10, textoMax: 500 };

const ICONOS = {
	archivo:
		'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
	marcador:
		'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
	cerrar: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
};

const VISTA_INICIO = { tipo: "inicio", id: null };

const estado = {
	historial: [VISTA_INICIO],
	posicion: 0,
	ordenAsc: false,
	filtro: "",
	mes: inicioDeMes(new Date()),
	carpetas: { favoritos: true, notas: true },
};

let els = null;
let temporizadorMensaje = null;

// ---------- Migración y persistencia segura ----------
function migrarClavesAnteriores() {
	try {
		CLAVES_ANTERIORES.forEach(([vieja, nueva]) => {
			const valor = localStorage.getItem(vieja);
			if (valor === null) return;
			if (localStorage.getItem(nueva) === null) {
				localStorage.setItem(nueva, valor);
			}
			localStorage.removeItem(vieja);
		});
	} catch (err) {
		console.warn("[bitacora] No se pudieron migrar las claves anteriores", err);
	}
}
migrarClavesAnteriores();

const recuperacionesVistas = new Set();
const recuperacionesPendientes = [];

function registrarRecuperacion(clave) {
	if (recuperacionesVistas.has(clave)) return;
	recuperacionesVistas.add(clave);
	recuperacionesPendientes.push(clave);
}

function leerJSON(clave, fallback) {
	let raw = null;
	try {
		raw = localStorage.getItem(clave);
	} catch (err) {
		console.warn("[bitacora] Almacenamiento no disponible", err);
		return fallback;
	}
	if (raw === null) return fallback;

	try {
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) throw new Error("Formato inesperado");
		return parsed;
	} catch (err) {
		console.warn(`[bitacora] Datos corruptos en "${clave}"`, err);
		registrarRecuperacion(clave);
		try {
			localStorage.removeItem(clave);
		} catch (_) {
			/* sin acción */
		}
		return fallback;
	}
}

function escribirJSON(clave, valor) {
	try {
		localStorage.setItem(clave, JSON.stringify(valor));
		return true;
	} catch (err) {
		console.error(`[bitacora] No se pudo guardar "${clave}"`, err);
		mostrarMensaje("No se pudo guardar: el almacenamiento del navegador no está disponible.");
		return false;
	}
}

// ---------- Favoritos ----------
function obtenerFavoritos() {
	const lista = leerJSON(CLAVE_FAVORITOS, []);
	return new Set(
		lista
			.filter(v => typeof v === "string" || typeof v === "number")
			.map(String),
	);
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
function esNotaValida(n) {
	return (
		n &&
		typeof n === "object" &&
		typeof n.id === "string" &&
		typeof n.titulo === "string" &&
		typeof n.texto === "string" &&
		typeof n.fecha === "string" &&
		!Number.isNaN(new Date(n.fecha).getTime())
	);
}

function leerNotas() {
	const lista = leerJSON(CLAVE_NOTAS, []);
	const validas = lista.filter(esNotaValida);
	if (validas.length !== lista.length) registrarRecuperacion(CLAVE_NOTAS);
	return validas;
}

function guardarNotas(lista) {
	return escribirJSON(CLAVE_NOTAS, lista);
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
	try {
		localStorage.removeItem(CLAVE_FAVORITOS);
		localStorage.removeItem(CLAVE_NOTAS);
	} catch (err) {
		console.error("[bitacora] No se pudo borrar la bitácora", err);
	}
	recuperacionesVistas.clear();
}

// ---------- Utilidades ----------
function inicioDeMes(fecha) {
	return new Date(fecha.getFullYear(), fecha.getMonth(), 1);
}

function claveDia(fecha) {
	const m = String(fecha.getMonth() + 1).padStart(2, "0");
	const d = String(fecha.getDate()).padStart(2, "0");
	return `${fecha.getFullYear()}-${m}-${d}`;
}

function ordenarNotas(lista) {
	const copia = [...lista].sort(
		(a, b) => new Date(b.fecha) - new Date(a.fecha),
	);
	return estado.ordenAsc ? copia.reverse() : copia;
}

function fichaPorId(id) {
	return fichas.find(f => String(f.id) === String(id)) || null;
}

function crearIcono(nombre) {
	const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	svg.setAttribute("class", "bitacora-icono");
	svg.setAttribute("viewBox", "0 0 24 24");
	svg.setAttribute("aria-hidden", "true");
	svg.innerHTML = ICONOS[nombre] || "";
	return svg;
}

function mostrarMensaje(texto) {
	if (!els?.mensaje) return;
	els.mensaje.textContent = texto;
	clearTimeout(temporizadorMensaje);
	temporizadorMensaje = setTimeout(() => {
		if (els?.mensaje) els.mensaje.textContent = "";
	}, 6000);
}

function mostrarAvisosRecuperacion() {
	if (!recuperacionesPendientes.length) return;
	recuperacionesPendientes.length = 0;
	mostrarMensaje(
		"Se detectaron datos dañados en la bitácora y se recuperó lo posible.",
	);
}

// ---------- Elementos ----------
function resolverElementos() {
	const $ = id => document.getElementById(id);
	const carpetas = {};
	["favoritos", "notas"].forEach(k => {
		carpetas[k] = {
			cab: document.querySelector(`[data-carpeta-cab="${k}"]`),
			lista: $(`bitacora-${k}-lista`),
			contador: document.querySelector(`[data-carpeta-contador="${k}"]`),
		};
	});

	els = {
		seccion: $("bitacora"),
		carpetas,
		btnNueva: $("btn-nueva-nota-rapida"),
		btnOrden: $("btn-bitacora-ordenar"),
		btnColapsar: $("btn-bitacora-colapsar"),
		buscador: $("bitacora-buscador"),
		filtro: $("bitacora-filtro"),
		btnBuscar: $("btn-bitacora-buscar"),
		btnIrNota: $("btn-bitacora-ir-nota"),
		calTitulo: $("bitacora-cal-titulo"),
		calDias: $("bitacora-cal-dias"),
		calPrev: $("bitacora-cal-prev"),
		calHoy: $("bitacora-cal-hoy"),
		calNext: $("bitacora-cal-next"),
		btnBorrar: $("btn-borrar-bitacora"),
		btnBorrarRapido: $("btn-borrar-bitacora-rapido"),
		btnEnfocarNota: $("btn-enfocar-nota"),
		btnAtras: $("btn-bitacora-atras"),
		btnAdelante: $("btn-bitacora-adelante"),
		titulo: $("titulo-bitacora"),
		btnEditar: $("btn-bitacora-editar"),
		btnEliminar: $("btn-bitacora-eliminar"),
		paneles: Array.from(document.querySelectorAll("#bitacora .bitacora-vista")),
		form: $("form-nota"),
		inputTitulo: $("nota-titulo"),
		inputTexto: $("nota-texto"),
		select: $("nota-descubrimiento"),
		errTitulo: $("nota-titulo-error"),
		errTexto: $("nota-texto-error"),
		contador: $("nota-contador"),
		btnCancelar: $("btn-nota-cancelar"),
		btnGuardar: $("btn-nota-guardar"),
		leerTitulo: $("nota-leer-titulo"),
		leerFecha: $("nota-leer-fecha"),
		leerTexto: $("nota-leer-texto"),
		leerRelacion: $("nota-leer-relacion"),
		leerRelacionTitulo: $("nota-leer-relacion-titulo"),
		btnVerFicha: $("btn-nota-ver-ficha"),
		mensaje: $("bitacora-mensaje"),
		resumen: $("bitacora-resumen"),
	};
}

// ---------- Delegación de favoritos en Biblioteca ----------
function conectarFavoritosBiblioteca() {
	const cont =
		document.getElementById("biblioteca-carrusel-paginas") ||
		document.getElementById("contenedor-fichas");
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

// ---------- Árbol ----------
function actualizarContadorCarpeta(clave, n) {
	const c = els.carpetas[clave]?.contador;
	if (c) c.textContent = String(n);
}

function crearVacio(texto) {
	const p = document.createElement("p");
	p.className = "bitacora-vacia";
	p.textContent = texto;
	return p;
}

function esNotaActiva(id) {
	const v = estado.historial[estado.posicion];
	return (v.tipo === "nota" || v.tipo === "editor") && v.id === id;
}

function renderFavoritosBitacora() {
	const cont = els?.carpetas.favoritos.lista;
	if (!cont) return;

	const todos = [...obtenerFavoritos()].map(fichaPorId).filter(Boolean);
	const filtro = normalizar(estado.filtro);
	const items = filtro
		? todos.filter(f => normalizar(f.titulo).includes(filtro))
		: todos;

	actualizarContadorCarpeta("favoritos", items.length);
	cont.replaceChildren();

	if (!items.length) {
		cont.appendChild(
			crearVacio(todos.length ? "Sin coincidencias." : "Aún no tienes favoritos."),
		);
		return;
	}

	const frag = document.createDocumentFragment();
	items.forEach(f => {
		const fila = document.createElement("div");
		fila.className = "bitacora-fila";

		const ver = document.createElement("button");
		ver.type = "button";
		ver.className = "bitacora-fila-btn bitacora-btn-ver";
		ver.dataset.fichaId = f.id;
		ver.title = `Ver ficha: ${f.titulo}`;
		const texto = document.createElement("span");
		texto.className = "bitacora-fila-texto";
		texto.textContent = f.titulo;
		ver.append(crearIcono("marcador"), texto);

		const quitar = document.createElement("button");
		quitar.type = "button";
		quitar.className = "bitacora-fila-quitar bitacora-btn-quitar";
		quitar.dataset.fichaId = f.id;
		quitar.setAttribute("aria-label", `Quitar de favoritos: ${f.titulo}`);
		quitar.title = "Quitar de favoritos";
		quitar.appendChild(crearIcono("cerrar"));

		fila.append(ver, quitar);
		frag.appendChild(fila);
	});
	cont.appendChild(frag);
}

function renderNotasBitacora() {
	const cont = els?.carpetas.notas.lista;
	if (!cont) return;

	const todas = ordenarNotas(leerNotas());
	const filtro = normalizar(estado.filtro);
	const items = filtro
		? todas.filter(
			n =>
				normalizar(n.titulo).includes(filtro) ||
				normalizar(n.texto).includes(filtro),
		)
		: todas;

	actualizarContadorCarpeta("notas", items.length);
	cont.replaceChildren();

	if (!items.length) {
		cont.appendChild(
			crearVacio(todas.length ? "Sin coincidencias." : "Aún no tienes notas."),
		);
		return;
	}

	const frag = document.createDocumentFragment();
	items.forEach(n => {
		const fila = document.createElement("div");
		fila.className = "bitacora-fila" + (esNotaActiva(n.id) ? " is-activa" : "");

		const abrir = document.createElement("button");
		abrir.type = "button";
		abrir.className = "bitacora-fila-btn nota-btn-abrir";
		abrir.dataset.id = n.id;
		abrir.title = n.titulo;
		const texto = document.createElement("span");
		texto.className = "bitacora-fila-texto";
		texto.textContent = n.titulo;
		abrir.append(crearIcono("archivo"), texto);

		fila.appendChild(abrir);
		frag.appendChild(fila);
	});
	cont.appendChild(frag);
}

function marcarFilaActiva() {
	els?.carpetas.notas.lista
		?.querySelectorAll(".nota-btn-abrir")
		.forEach(btn => {
			btn
				.closest(".bitacora-fila")
				?.classList.toggle("is-activa", esNotaActiva(btn.dataset.id));
		});
}

function renderArbol() {
	renderFavoritosBitacora();
	renderNotasBitacora();
}

function aplicarCarpetas() {
	Object.entries(els.carpetas).forEach(([clave, c]) => {
		const abierta = estado.carpetas[clave];
		c.cab?.setAttribute("aria-expanded", String(abierta));
		if (c.lista) c.lista.hidden = !abierta;
	});

	const todasCerradas = !Object.values(estado.carpetas).some(Boolean);
	if (els.btnColapsar) {
		const etiqueta = todasCerradas
			? "Expandir todas las carpetas"
			: "Contraer todas las carpetas";
		els.btnColapsar.setAttribute("aria-pressed", String(todasCerradas));
		els.btnColapsar.setAttribute("aria-label", etiqueta);
		els.btnColapsar.title = etiqueta;
	}
}

// ---------- Calendario ----------
function renderCalendario() {
	if (!els?.calDias || !els.calTitulo) return;

	const porDia = new Map();
	ordenarNotasRecientes(leerNotas()).forEach(n => {
		const clave = claveDia(new Date(n.fecha));
		if (!porDia.has(clave)) porDia.set(clave, []);
		porDia.get(clave).push(n);
	});

	const hoy = claveDia(new Date());
	const anio = estado.mes.getFullYear();
	const mes = estado.mes.getMonth();

	let nombreMes = estado.mes
		.toLocaleDateString("es-MX", { month: "short" })
		.replace(".", "");
	nombreMes = nombreMes.charAt(0).toUpperCase() + nombreMes.slice(1) + ".";
	const spanAnio = document.createElement("span");
	spanAnio.textContent = String(anio);
	els.calTitulo.replaceChildren(document.createTextNode(`${nombreMes} `), spanAnio);

	const desfase = (new Date(anio, mes, 1).getDay() + 6) % 7; // semana inicia en lunes
	const frag = document.createDocumentFragment();

	for (let i = 0; i < 42; i += 1) {
		const fecha = new Date(anio, mes, 1 - desfase + i);
		const clave = claveDia(fecha);
		const notas = porDia.get(clave) || [];

		const celda = document.createElement(notas.length ? "button" : "span");
		celda.className =
			"bitacora-cal-dia" +
			(fecha.getMonth() === mes ? "" : " is-otro-mes") +
			(clave === hoy ? " is-hoy" : "") +
			(notas.length ? " tiene-notas" : "");
		celda.textContent = String(fecha.getDate());

		if (notas.length) {
			celda.type = "button";
			celda.dataset.nota = notas[0].id;
			celda.setAttribute(
				"aria-label",
				`${fecha.toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" })}: ${notas.length} ${notas.length === 1 ? "nota" : "notas"}`,
			);
		}
		frag.appendChild(celda);
	}
	els.calDias.replaceChildren(frag);
}

function ordenarNotasRecientes(lista) {
	return [...lista].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
}

function renderResumen() {
	if (!els?.resumen) return;
	const n = leerNotas().length;
	const f = obtenerFavoritos().size;
	els.resumen.textContent = `${n} ${n === 1 ? "nota" : "notas"} · ${f} ${f === 1 ? "favorito" : "favoritos"}`;
}

function renderBitacora() {
	if (!els) return;
	renderArbol();
	renderCalendario();
	renderResumen();
}

// ---------- Vistas e historial ----------
function vistaActual() {
	return estado.historial[estado.posicion];
}

function navegar(vista, { reemplazar = false } = {}) {
	if (reemplazar) {
		estado.historial[estado.posicion] = vista;
	} else {
		estado.historial = estado.historial.slice(0, estado.posicion + 1);
		estado.historial.push(vista);
		estado.posicion = estado.historial.length - 1;
	}
	mostrarVista();
}

function moverHistorial(delta) {
	const destino = estado.posicion + delta;
	if (destino < 0 || destino >= estado.historial.length) return;
	estado.posicion = destino;
	mostrarVista();
}

function mostrarVista() {
	let vista = vistaActual();
	let nota = null;

	if (vista.tipo === "nota" || (vista.tipo === "editor" && vista.id)) {
		nota = leerNotas().find(n => n.id === vista.id) || null;
		if (!nota) {
			vista = VISTA_INICIO;
			estado.historial[estado.posicion] = vista;
		}
	}

	els.paneles.forEach(p => {
		p.hidden = p.dataset.vista !== vista.tipo;
	});

	if (vista.tipo === "editor") prepararEditor(nota);
	if (vista.tipo === "nota") pintarNota(nota);

	let titulo = "Nueva pestaña";
	if (vista.tipo === "nota") titulo = nota.titulo;
	if (vista.tipo === "editor") titulo = nota ? `Editando: ${nota.titulo}` : "Nueva nota";
	els.titulo.textContent = titulo;

	els.btnEditar.hidden = vista.tipo !== "nota";
	els.btnEliminar.hidden = vista.tipo !== "nota";
	els.btnAtras.disabled = estado.posicion <= 0;
	els.btnAdelante.disabled = estado.posicion >= estado.historial.length - 1;

	marcarFilaActiva();
}

function abrirNota(id) {
	navegar({ tipo: "nota", id });
}

function abrirEditor(id = null) {
	navegar({ tipo: "editor", id });
	els.inputTitulo.focus();
}

// ---------- Editor ----------
function setError(campo, elError, mensaje) {
	elError.textContent = mensaje;
	elError.hidden = !mensaje;
	campo.setAttribute("aria-invalid", String(Boolean(mensaje)));
}

function limpiarErrores() {
	setError(els.inputTitulo, els.errTitulo, "");
	setError(els.inputTexto, els.errTexto, "");
}

function actualizarContadores() {
	els.contador.textContent = `Título ${els.inputTitulo.value.length}/${LIMITES.tituloMax} · Texto ${els.inputTexto.value.length}/${LIMITES.textoMax}`;
}

function prepararEditor(nota) {
	els.form.reset();
	limpiarErrores();
	els.form.dataset.editando = nota ? nota.id : "";
	if (nota) {
		els.inputTitulo.value = nota.titulo;
		els.inputTexto.value = nota.texto;
		els.select.value = nota.descubrimientoId || "";
	}
	els.btnGuardar.textContent = nota ? "Guardar cambios" : "Guardar nota";
	actualizarContadores();
}

function errorDeLongitud(nombre, valor, min, max) {
	const n = valor.length;
	if (n === 0) return `El ${nombre} es obligatorio.`;
	if (n < min) return `El ${nombre} debe tener al menos ${min} caracteres (tiene ${n}).`;
	if (n > max) return `El ${nombre} no puede superar ${max} caracteres (tiene ${n}).`;
	return "";
}

function leerFormulario() {
	const idSeleccionado = els.select.value;
	return {
		titulo: els.inputTitulo.value.trim(),
		texto: els.inputTexto.value.trim(),
		descubrimientoId: fichaPorId(idSeleccionado) ? idSeleccionado : null,
	};
}

function validarFormulario(datos) {
	const errTitulo = errorDeLongitud("título", datos.titulo, LIMITES.tituloMin, LIMITES.tituloMax);
	const errTexto = errorDeLongitud("texto", datos.texto, LIMITES.textoMin, LIMITES.textoMax);

	setError(els.inputTitulo, els.errTitulo, errTitulo);
	setError(els.inputTexto, els.errTexto, errTexto);

	if (errTitulo) els.inputTitulo.focus();
	else if (errTexto) els.inputTexto.focus();

	return !errTitulo && !errTexto;
}

function guardarDesdeFormulario() {
	const datos = leerFormulario();
	if (!validarFormulario(datos)) return;

	const idEditando = els.form.dataset.editando;
	let nota;

	if (idEditando) {
		nota = actualizarNota(idEditando, datos);
		if (!nota) {
			mostrarMensaje("No se encontró la nota que intentabas editar.");
			navegar(VISTA_INICIO, { reemplazar: true });
			renderBitacora();
			return;
		}
		mostrarMensaje("Cambios guardados.");
	} else {
		nota = crearNota(datos);
		mostrarMensaje("Nota guardada.");
	}

	renderBitacora();
	navegar({ tipo: "nota", id: nota.id }, { reemplazar: true });
	document.dispatchEvent(new CustomEvent("notas:actualizadas"));
}

function cancelarEdicion() {
	const id = els.form.dataset.editando;
	navegar(id ? { tipo: "nota", id } : VISTA_INICIO, { reemplazar: true });
}

function poblarSelectDescubrimientos() {
	const sel = els?.select;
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

// ---------- Lectura ----------
function pintarNota(nota) {
	els.leerTitulo.textContent = nota.titulo;
	els.leerFecha.textContent = new Date(nota.fecha).toLocaleString("es-MX");
	els.leerTexto.textContent = nota.texto;

	const rel = nota.descubrimientoId ? fichaPorId(nota.descubrimientoId) : null;
	els.leerRelacion.hidden = !rel;
	if (rel) {
		els.leerRelacionTitulo.textContent = rel.titulo;
		els.btnVerFicha.dataset.fichaId = rel.id;
	}
}

function solicitarEliminarNota(id) {
	const nota = leerNotas().find(n => n.id === id);
	if (!nota) return;

	const ok = window.confirm(
		`¿Eliminar la nota «${nota.titulo}»? Esta acción no se puede deshacer.`,
	);
	if (!ok) return;

	eliminarNota(id);
	renderBitacora();
	navegar(VISTA_INICIO, { reemplazar: true });
	mostrarMensaje("Nota eliminada.");
	document.dispatchEvent(new CustomEvent("notas:actualizadas"));
}

// ---------- Borrar bitácora ----------
function solicitarBorradoBitacora() {
	const ok = window.confirm(
		"¿Borrar todos los favoritos y notas? Esta acción no se puede deshacer.",
	);
	if (!ok) return;

	borrarBitacora();
	estado.historial = [VISTA_INICIO];
	estado.posicion = 0;
	renderBitacora();
	mostrarVista();
	mostrarMensaje("Bitácora borrada.");
	document.dispatchEvent(new CustomEvent("favoritos:actualizados"));
}

// ---------- Buscador del árbol ----------
function alternarBuscador(forzarAbierto) {
	const abrir = forzarAbierto ?? els.buscador.hidden;
	els.buscador.hidden = !abrir;
	els.btnBuscar.setAttribute("aria-expanded", String(abrir));

	if (abrir) {
		els.filtro.focus();
	} else if (estado.filtro) {
		estado.filtro = "";
		els.filtro.value = "";
		renderArbol();
	}
}

// ---------- Eventos ----------
function conectarEventos() {
	els.btnNueva?.addEventListener("click", () => abrirEditor(null));
	els.btnEnfocarNota?.addEventListener("click", () => abrirEditor(null));
	els.btnIrNota?.addEventListener("click", () => alternarBuscador(true));
	els.btnBuscar?.addEventListener("click", () => alternarBuscador());

	els.btnBorrar?.addEventListener("click", solicitarBorradoBitacora);
	els.btnBorrarRapido?.addEventListener("click", solicitarBorradoBitacora);

	els.btnAtras?.addEventListener("click", () => moverHistorial(-1));
	els.btnAdelante?.addEventListener("click", () => moverHistorial(1));

	els.btnEditar?.addEventListener("click", () => {
		const v = vistaActual();
		if (v.tipo === "nota") abrirEditor(v.id);
	});
	els.btnEliminar?.addEventListener("click", () => {
		const v = vistaActual();
		if (v.tipo === "nota") solicitarEliminarNota(v.id);
	});

	els.btnOrden?.addEventListener("click", () => {
		estado.ordenAsc = !estado.ordenAsc;
		const etiqueta = estado.ordenAsc
			? "Orden de notas: más antiguas primero"
			: "Orden de notas: más recientes primero";
		els.btnOrden.setAttribute("aria-pressed", String(estado.ordenAsc));
		els.btnOrden.dataset.activo = String(estado.ordenAsc);
		els.btnOrden.setAttribute("aria-label", etiqueta);
		els.btnOrden.title = etiqueta;
		renderNotasBitacora();
	});

	els.btnColapsar?.addEventListener("click", () => {
		const abrirTodas = !Object.values(estado.carpetas).some(Boolean);
		Object.keys(estado.carpetas).forEach(k => {
			estado.carpetas[k] = abrirTodas;
		});
		aplicarCarpetas();
	});

	Object.entries(els.carpetas).forEach(([clave, c]) => {
		c.cab?.addEventListener("click", () => {
			estado.carpetas[clave] = !estado.carpetas[clave];
			aplicarCarpetas();
		});
	});

	// Los enlaces del encabezado (#bitacora-favoritos / #bitacora-notas) expanden su carpeta
	document.addEventListener("click", e => {
		const enlace = e.target.closest(
			'a[href="#bitacora-favoritos"], a[href="#bitacora-notas"]',
		);
		if (!enlace) return;
		const clave = enlace.getAttribute("href").replace("#bitacora-", "");
		estado.carpetas[clave] = true;
		aplicarCarpetas();
		els.carpetas[clave]?.cab?.focus({ preventScroll: true });
	});

	els.filtro?.addEventListener("input", e => {
		estado.filtro = e.target.value;
		if (estado.filtro) {
			estado.carpetas.favoritos = true;
			estado.carpetas.notas = true;
			aplicarCarpetas();
		}
		renderArbol();
	});
	els.filtro?.addEventListener("keydown", e => {
		if (e.key === "Escape") {
			alternarBuscador(false);
			els.btnBuscar?.focus();
		}
	});

	// Calendario
	els.calPrev?.addEventListener("click", () => {
		estado.mes = new Date(estado.mes.getFullYear(), estado.mes.getMonth() - 1, 1);
		renderCalendario();
	});
	els.calNext?.addEventListener("click", () => {
		estado.mes = new Date(estado.mes.getFullYear(), estado.mes.getMonth() + 1, 1);
		renderCalendario();
	});
	els.calHoy?.addEventListener("click", () => {
		estado.mes = inicioDeMes(new Date());
		renderCalendario();
	});
	els.calDias?.addEventListener("click", e => {
		const dia = e.target.closest(".tiene-notas");
		if (dia?.dataset.nota) abrirNota(dia.dataset.nota);
	});

	// Formulario
	els.form?.addEventListener("submit", e => {
		e.preventDefault();
		guardarDesdeFormulario();
	});
	els.form?.addEventListener("keydown", e => {
		if (e.key === "Escape") cancelarEdicion();
	});
	els.btnCancelar?.addEventListener("click", cancelarEdicion);
	els.inputTitulo?.addEventListener("input", () => {
		setError(els.inputTitulo, els.errTitulo, "");
		actualizarContadores();
	});
	els.inputTexto?.addEventListener("input", () => {
		setError(els.inputTexto, els.errTexto, "");
		actualizarContadores();
	});

	// Delegación en la sección
	els.seccion?.addEventListener("click", e => {
		const quitar = e.target.closest(".bitacora-btn-quitar");
		if (quitar) {
			alternarFavorito(quitar.dataset.fichaId);
			renderBitacora();
			mostrarMensaje("Quitado de favoritos.");
			return;
		}

		const ver = e.target.closest(".bitacora-btn-ver, #btn-nota-ver-ficha");
		if (ver) {
			document.dispatchEvent(
				new CustomEvent("ficha:abrir-detalle", {
					detail: { id: ver.dataset.fichaId },
				}),
			);
			return;
		}

		const abrir = e.target.closest(".nota-btn-abrir");
		if (abrir) abrirNota(abrir.dataset.id);
	});
}

// ---------- Init ----------
function initBitacora() {
	conectarFavoritosBiblioteca();
	resolverElementos();
	if (!els.seccion) return;

	poblarSelectDescubrimientos();
	conectarEventos();
	aplicarCarpetas();
	renderBitacora();
	mostrarVista();
	mostrarAvisosRecuperacion();

	document.addEventListener("favoritos:actualizados", () => {
		renderFavoritosBitacora();
		renderResumen();
	});

	document.addEventListener("notas:actualizadas", () => {
		renderNotasBitacora();
		renderCalendario();
		renderResumen();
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
	renderFicha,
	CLAVE_FAVORITOS,
	CLAVE_NOTAS,
};