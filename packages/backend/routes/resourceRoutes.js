import { PedidoController } from "../controllers/pedidoController.js";
import express from "express";
import { comercioErrorHandler } from "../middlewares/resourceErrorHandler.js";
import { loggerMiddleware } from "../middlewares/loggerMiddleware.js";

const pathPedido = "/pedidos";
const pathClientes = "/clientes";

export default function alojamientoRoutes(getController) {
  const router = express.Router();

  router.use(loggerMiddleware);
  //Devuelve todos los pedidos
  router.get(pathPedido, async (req, res) => {
    console.log(`Busco todos los pedidos`);
    getController(PedidoController).buscarTodos(req, res);
  });

  //Devuelve un pedido segun su id
  router.get(pathPedido + "/:id", async (req, res, next) => {
    console.log(`Busco pedido por id`);
    getController(PedidoController).consultar(req, res, next);
  });

  //Devuelve los pedidos de un usuario
  router.get(pathClientes + "/:usuario", async (req, res, next) => {
    console.log(`Busco los pedidos por usuario_id`);
    getController(PedidoController).buscarHistorialUser(req, res, next);
  });

  //Cancelar un pedido
  router.post(pathPedido + "/:id/cancelar", async (req, res, next) => {
    console.log(`Cancelar un pedido dado un id`);
    getController(PedidoController).cancelar(req, res, next);
  });

  //Crear un pedido
  router.post(pathPedido, async (req, res, next) => {
    console.log(`Crear un pedido`);
    getController(PedidoController).crear(req, res, next);
  });

  router.use(comercioErrorHandler);

  return router;
}
