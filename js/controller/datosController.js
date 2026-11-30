function renderFicha(fichas) {
	const contenedor = document.querySelector(".--contenedor-fichas");
	const front = ["nombre", "anio", "area", "imagen"];

	fichas.forEach(e => {
		const ficha = document.createElement("DIV");
		const card1 = document.createElement("DIV");
		const card2 = document.createElement("DIV");

		card1.classList.add(".card1");
		card2.classList.add(".card2");

		ficha.classList.add(".render-ficha");
		for (const [key, value] of Object.entries(e)) {
			if (key !== "id") {
				const p = document.createElement("P");
				p.classList.add(key);
				p.textContent = value;
				if (front.includes(key)) {
					card1.appendChild(p);
				} else {
					card2.appendChild(p);
				}
				ficha.append(card1, card2);
			}
		}
		contenedor.appendChild(ficha);
	});

	console.log(contenedor);
}

function renderCientifico() {}

function renderHito() {}

export { renderFicha, renderCientifico, renderHito };
