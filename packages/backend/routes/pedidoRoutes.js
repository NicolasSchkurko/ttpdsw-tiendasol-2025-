import express from "express";
import { comercioErrorHandler } from "../middlewares/resourceErrorHandler.js";
//import { loggerMiddleware } from "../middlewares/loggerMiddleware.js";

const pathPedido = "/pedidos";

export default function pedidoRoutes(pedidoController) {
  const router = express.Router();
  //router.use(loggerMiddleware);

  // --- Rutas de Pedidos ---

  // GET /pedidos - Devuelve todos los pedidos
  router.get(pathPedido, pedidoController.buscarTodos.bind(pedidoController));

  // GET /pedidos/:id - Devuelve un pedido segun su id
  router.get(
    `${pathPedido}/:id`,
    pedidoController.consultar.bind(pedidoController),
  );

  // POST /pedidos/:id/cancelar - Cancela un pedido
  router.post(
    `${pathPedido}/:id/cancelar`,
    pedidoController.cancelar.bind(pedidoController),
  );

  // POST /pedidos/:id/enviar - envia un pedido
  router.post(
    `${pathPedido}/:id/enviar`,
    pedidoController.enviar.bind(pedidoController),
  );

  // POST /pedidos - Crea un pedido
  router.post(pathPedido, pedidoController.crear.bind(pedidoController));

  router.use(comercioErrorHandler);

  return router;
}
