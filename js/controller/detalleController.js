// js/controller/detalleController.js
import { fichas } from "../model/datos.js";

function abrirDetalle(id) {
	console.log("holi");
	const f = fichas.find(x => x.id === id);
	if (!f) return;
	const dlg = document.getElementById("modal-detalle-descubrimiento");
	if (!dlg) return;

	document.getElementById("detalle-titulo").textContent = f.titulo;
	document.getElementById("detalle-anio").textContent = f.anio;
	document.getElementById("detalle-area").textContent = f.area;
	document.getElementById("detalle-tipo").textContent = f.tipo;
	document.getElementById("detalle-estado-madurez").textContent =
		f.estadoMadurez;
	document.getElementById("detalle-protagonistas").textContent =
		"Protagonistas: " + f.protagonistas.join(", ");
	document.getElementById("detalle-resumen").textContent = f.resumen;
	document.getElementById("detalle-problema").textContent = f.problema;
	document.getElementById("detalle-explicacion").textContent = f.explicacion;
	document.getElementById("detalle-impacto").textContent = f.impacto;
	document.getElementById("detalle-limitaciones").textContent =
		f.limitaciones ?? "";

	const img = document.getElementById("detalle-imagen");
	img.src = f.imagen || "";
	img.alt = "Imagen de " + f.titulo;

	const a = document.getElementById("detalle-fuente-url");
	a.href = f.fuenteURL;
	document.getElementById("detalle-fuente-titulo").textContent = f.fuenteTitulo;
	document.getElementById("detalle-fecha-consulta").textContent =
		"Consultado: " + f.fechaConsulta;

	const btnFav = document.getElementById("detalle-btn-favorito");
	if (btnFav) btnFav.dataset.fichaId = f.id;

	if (!dlg.open) dlg.showModal();
}

function initDetalle() {
	const dlg = document.getElementById("modal-detalle-descubrimiento");
	const cerrar = document.getElementById("cerrar-detalle-descubrimiento");
	if (cerrar && dlg) cerrar.addEventListener("click", () => dlg.close());

	document.addEventListener("ficha:abrir-detalle", e => {
		abrirDetalle(e.detail.id);
	});

	// Delegación sobre el contenedor de fichas para "Ver ficha completa"
	const cont = document.getElementById("biblioteca-carrusel-paginas");
	console.log(cont);
	if (cont && cont.dataset.detalleVinculado !== "true") {
		cont.dataset.detalleVinculado = "true";
		cont.addEventListener("click", e => {
			console.log(e);
			const btn = e.target.closest(".ficha-btn-detalle");
			if (!btn) return;
			abrirDetalle(btn.dataset.fichaId);
		});
	}
}

export { initDetalle, abrirDetalle };
