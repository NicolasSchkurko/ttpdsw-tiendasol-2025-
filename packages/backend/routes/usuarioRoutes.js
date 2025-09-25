import express from "express";
import { comercioErrorHandler } from "../middlewares/resourceErrorHandler.js";
import { loggerMiddleware } from "../middlewares/loggerMiddleware.js";
import { UsuarioController } from "../controllers/usuarioController.js";

const pathUsuario = "/usuarios";

export default function usuarioRoutes(usuarioController) {
  const router = express.Router();
  router.use(loggerMiddleware);

  // GET /usuarios/pedidos/:usuarioId - Devuelve los pedidos de un usuario
  router.get(
    `${pathUsuario}/pedidos/:usuarioId`,
    usuarioController.buscarPedidosPorUsuarioId.bind(usuarioController),
  );

  router.use(comercioErrorHandler);

  return router;
}
