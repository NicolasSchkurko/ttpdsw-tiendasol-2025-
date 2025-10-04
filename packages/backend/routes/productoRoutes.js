import express from "express";
import { comercioErrorHandler } from "../middlewares/resourceErrorHandler.js";

const pathProducto = "/productos";

export default function productoRoutes(productoController) {
  const router = express.Router();

  // GET /productos - Devuelve todos los productos
  router.get(
    pathProducto,
    productoController.buscarTodos.bind(productoController),
  );

  // GET /productos/:id - Devuelve un producto por su id
  router.get(
    `${pathProducto}/:id`,
    productoController.buscarPorId.bind(productoController),
  );

  // POST /productos - Crea un nuevo producto
  router.post(
    pathProducto,
    productoController.crear.bind(productoController),
  );

  router.use(comercioErrorHandler);

  return router;
}
