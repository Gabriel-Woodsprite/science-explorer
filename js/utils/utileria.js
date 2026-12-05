function normalizar(valor) {
	return (valor ?? "").toString().toLowerCase().trim();
}

export { normalizar };
