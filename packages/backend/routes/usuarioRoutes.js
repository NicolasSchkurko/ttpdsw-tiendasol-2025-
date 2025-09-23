import { PedidoController } from "../controllers/pedidoController.js";
import express from "express";
import { comercioErrorHandler } from "../middlewares/resourceErrorHandler.js";
import { loggerMiddleware } from "../middlewares/loggerMiddleware.js";

const pathPedido = "/usuarios";

export default function alojamientoRoutes(getController) {
  const router = express.Router();
  const pedidoController = getController(PedidoController);

  router.use(loggerMiddleware);

  // GET /usuarios/:usuarioId - Devuelve los pedidos de un usuario
  router.get(`${pathPedido}/pedidos/:usuarioId`, (req, res, next) => {
    pedidoController.buscarPorUsuarioId(req, res, next);
  });

  router.use(comercioErrorHandler);

  return router;
}
