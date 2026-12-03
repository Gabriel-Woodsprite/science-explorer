import { fichas } from "./model/datos.js";
import { renderFicha } from "./controller/datosController.js";
import { buscador } from "./controller/buscadorController.js";
import { initNavContextual } from "./utils/navContextual.js";
import { initBitacora } from "./controller/bitacoraController.js";

buscador();
initBitacora();
initNavContextual();
// añadirFavoritos();
