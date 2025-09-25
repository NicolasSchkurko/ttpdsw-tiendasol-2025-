import { PedidoNoExiste } from "../errors/PedidoNoExiste.js";
import { UsuarioNoExiste } from "../errors/UsuarioNoExiste.js";
import { ProductoNoExiste } from "../errors/ProductoNoExiste.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export function comercioErrorHandler(err, _req, res, _next) {
  console.error(err); // Es buena práctica loguear el error

  switch (true) {
    case err instanceof ErrorDeValidacion:
      return res.status(400).json({ message: err.message });

    case err instanceof ProductoNoExiste:
    case err instanceof PedidoNoExiste:
    case err instanceof UsuarioNoExiste:
      return res.status(404).json({ message: err.message });

    default:
      return res
        .status(500)
        .json({ message: "Ups. Algo sucedió en el servidor." });
  }
}
