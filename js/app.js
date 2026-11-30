import { biblioteca } from "./biblioteca.js";
import { renderFicha } from "./controller/datosController.js";
import { fichas } from "./model/datos.js";
import { initNavContextual } from "./utils/navContextual.js";

biblioteca();
renderFicha(fichas);
initNavContextual();