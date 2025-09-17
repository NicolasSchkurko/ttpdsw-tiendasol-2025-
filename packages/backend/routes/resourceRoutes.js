import { PedidoController } from "../controllers/pedidoController.js";
import express from "express";
import { comercioErrorHandler } from "../middlewares/resourceErrorHandler.js";
import { loggerMiddleware } from "../middlewares/loggerMiddleware.js";

const pathPedido = "/pedidos";

export default function alojamientoRoutes(getController) {
  const router = express.Router();
  const pedidoController = getController(PedidoController);

  router.use(loggerMiddleware);

  // --- Rutas de Pedidos ---

  // GET /pedidos - Devuelve todos los pedidos
  router.get(pathPedido, (req, res, next) => {
    pedidoController.buscarTodos(req, res, next);
  });

  // GET /pedidos/:id - Devuelve un pedido segun su id
  router.get(`${pathPedido}/:id`, (req, res, next) => {
    pedidoController.consultar(req, res, next);
  });

  // GET /pedidos/usuario/:usuarioId - Devuelve los pedidos de un usuario
  router.get(`${pathPedido}/usuario/:usuarioId`, (req, res, next) => {
    // Corregido para llamar al método correcto y usar el nombre de parámetro correcto.
    pedidoController.buscarPorUsuarioId(req, res, next);
  });

  // POST /pedidos/:id/cancelar - Cancela un pedido
  router.post(`${pathPedido}/:id/cancelar`, (req, res, next) => {
    pedidoController.cancelar(req, res, next);
  });

  // POST /pedidos/:id/enviar - envia un pedido
  router.post(`${pathPedido}/:id/enviar`, (req, res, next) => {
    pedidoController.enviar(req, res, next);
  });

  // POST /pedidos - Crea un pedido
  router.post(pathPedido, (req, res, next) => {
    pedidoController.crear(req, res, next);
  });

  router.use(comercioErrorHandler);

  return router;
}
