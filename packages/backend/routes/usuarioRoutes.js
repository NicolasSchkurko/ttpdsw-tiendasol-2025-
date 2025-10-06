import express from "express";
import { comercioErrorHandler } from "../middlewares/resourceErrorHandler.js";

const pathUsuario = "/usuarios";

export default function usuarioRoutes(usuarioController) {
export default function usuarioRoutes(usuarioController) {
  const router = express.Router();

  // GET /usuarios - Devuelve todos los usuarios
  router.get(
    pathUsuario,
    usuarioController.buscarTodos.bind(usuarioController),
  );

  // GET /usuarios/:id - Devuelve un usuario por su id
  router.get(
    `${pathUsuario}/:id`,
    usuarioController.buscarPorId.bind(usuarioController),
  );

  // POST /usuarios - Crea un nuevo usuario
  router.post(
    pathUsuario,
    usuarioController.crear.bind(usuarioController),
  );

  // GET /usuarios/:id/pedidos - Devuelve el historial de pedidos de un usuario
  router.get(
    `${pathUsuario}/:id/pedidos`,
    usuarioController.buscarPedidosPorUsuario.bind(usuarioController),
  );

  router.use(comercioErrorHandler);

  return router;
}
