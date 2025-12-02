import { PedidoNoExiste } from "../errors/PedidoNoExiste.js";
import { UsuarioNoExiste } from "../errors/UsuarioNoExiste.js";
import { ProductoNoExiste } from "../errors/ProductoNoExiste.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

import { PedidoCancelado } from "../errors/PedidoCancelado.js";
import { PedidoEntregado } from "../errors/PedidoEntregado.js";
import { PedidoEnviado } from "../errors/PedidoEnviado.js";
import { ErrorDeValidacionUser } from "../errors/ErrorValidacionUser.js";
import { DatosYaExistentes } from "../errors/DatosYaExistentes.js";
import { NoEsVendedor } from "../errors/NoEsVendedor.js";

import { StockInsuficiente } from "../errors/StockInsuficiente.js";

// --- ESTE ERA EL QUE FALTABA ---
import { ErrorItems } from "../errors/ErrorItems.js";
// ------------------------------

import { CredencialesInvalidas } from "../errors/CredencialesInvalidas.js";

export function comercioErrorHandler(err, _req, res, _next) {
  console.error(err); 

  switch (true) {
    case err instanceof ErrorDeValidacion:
    case err instanceof ErrorItems:
      return res.status(400).json({ message: err.message });

    case err instanceof CredencialesInvalidas:
      return res.status(401).json({ message: err.message });

    case err instanceof ProductoNoExiste:
    case err instanceof PedidoNoExiste:
    case err instanceof UsuarioNoExiste:
      return res.status(404).json({ message: err.message });

    case err instanceof PedidoCancelado:
    case err instanceof PedidoEntregado:
    case err instanceof PedidoEnviado:
    case err instanceof ErrorDeValidacionUser:
    case err instanceof DatosYaExistentes:
    case err instanceof NoEsVendedor:
      return res.status(409).json({ message: err.message });

    case err instanceof StockInsuficiente:
      return res.status(422).json({ message: err.message });

    default:
      return res
        .status(500)
        .json({ message: "Ups. Algo sucedió en el servidor." });
  }
}