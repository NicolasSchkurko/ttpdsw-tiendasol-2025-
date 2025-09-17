import { PedidoNoExiste } from "../errors/PedidoNoExiste.js";
import { UsuarioNoExiste } from "../errors/UsuarioNoExiste.js";

export function comercioErrorHandler(err, _req, res, _next) {
  console.log(err.message);

  if (
    err.constructor.name == PedidoNoExiste.name ||
    err.constructor.name == UsuarioNoExiste.name
  ) {
    res.status(404).json({ id: err.id, message: err.message });
    return;
  }

  res.status(500).json({ error: "Ups. Algo sucedio en el servidor." });
}
