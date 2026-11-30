import { biblioteca } from "./biblioteca.js";
import { renderFicha } from "./controller/datosController.js";
import { fichas } from "./model/datos.js";

biblioteca();
renderFicha(fichas);
