/*
	+-----------------------------------------------------------------------+
	|                  SPLIT TEXT Y ESCENAS PERSISTENTES                    |
	+-----------------------------------------------------------------------+
*/

function obtenerContenedorScroll() {
	return document.querySelector("main") || null;
}

function obtenerSeccionActivaPorPosicion(secciones, scroller) {
	if (!secciones.length || !scroller) return null;

	const scrollerRect = scroller.getBoundingClientRect();
	const alturaVisible = scroller.clientHeight || window.innerHeight;
	const umbral = scrollerRect.top + alturaVisible * 0.45;

	let candidata = secciones[0];
	for (const sec of secciones) {
		const rect = sec.getBoundingClientRect();
		if (rect.top <= umbral && rect.bottom > scrollerRect.top + 40) {
			candidata = sec;
		}
	}
	return candidata;
}

function activarEscena(seccion) {
	if (!seccion) return;
	seccion.classList.add("is-escena-activa", "is-split-visible");
	seccion.classList.remove("is-escena-saliente", "is-split-reversa");
}

function desactivarEscena(seccion) {
	if (!seccion) return;
	seccion.classList.remove("is-escena-activa", "is-split-visible");
}

function initSplitText() {
	const arrancar = () => {
		const secciones = Array.from(
			document.querySelectorAll("main > section.seccion-bloque"),
		);
		if (!secciones.length) return;

		const scroller = obtenerContenedorScroll();

		const sincronizarSeccionVisible = () => {
			if (!scroller) return;
			const activa = obtenerSeccionActivaPorPosicion(secciones, scroller);
			secciones.forEach(sec => {
				if (sec === activa) {
					activarEscena(sec);
				} else {
					desactivarEscena(sec);
				}
			});
		};

		if (scroller) {
			scroller.addEventListener("scroll", sincronizarSeccionVisible, {
				passive: true,
			});
			scroller.addEventListener("scrollend", sincronizarSeccionVisible, {
				passive: true,
			});
		}

		window.addEventListener("hashchange", sincronizarSeccionVisible);

		if (!("IntersectionObserver" in window)) {
			secciones.forEach(activarEscena);
			return;
		}

		const observer = new IntersectionObserver(
			entries => {
				entries.forEach(entry => {
					const sec = entry.target;
					if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
						activarEscena(sec);
					} else if (!entry.isIntersecting) {
						desactivarEscena(sec);
					}
				});
			},
			{
				root: scroller,
				threshold: [0, 0.1, 0.25, 0.5],
			},
		);

		secciones.forEach(sec => observer.observe(sec));
		sincronizarSeccionVisible();
	};

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", arrancar);
	} else {
		arrancar();
	}
}

export { initSplitText };