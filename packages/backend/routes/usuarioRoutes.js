import express from "express";
import { comercioErrorHandler } from "../middlewares/resourceErrorHandler.js";
//import { loggerMiddleware } from "../middlewares/loggerMiddleware.js";

const pathUsuario = "/usuarios";

export default function usuarioRoutes(pedidoController) {
  const router = express.Router();
  //router.use(loggerMiddleware);

  // GET /usuarios/pedidos/:usuarioId - Devuelve los pedidos de un usuario
  router.get(
    `${pathUsuario}/pedidos/:usuarioId`,
    pedidoController.buscarPorUsuarioId.bind(pedidoController),
  );

  router.use(comercioErrorHandler);

  return router;
}
