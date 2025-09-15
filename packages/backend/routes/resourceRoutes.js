import { pedidoController } from "../controllers/pedidoController.js"
import express from "express"
import { resourceErrorHandler } from "../middlewares/resourceErrorHandler.js"
import { loggerMiddleware } from "../middlewares/loggerMiddleware.js"

const pathComercio = "/busco";

export default function alojamientoRoutes(getController) {
  const router = express.Router();

  router.use(loggerMiddleware);

  router.get(pathComercio, async (req, res) => {
    try {
      await getController(pedidoController).buscarTodos(req, res);
    } catch (err) {
      //usamos el error
    }
  });

  router.post(pathComercio, async (req, res, next) => {
    try {
      await getController(pedidoController).crear(req, res);
    } catch (err) {
      next(err);
    }
  });

  router.get(pathComercio + "/:id", async (req, res, next) => {
    try {
      await getController(pedidoController).findById(req, res);
    } catch (err) {
      next(err);
    }
  });

  router.delete(pathComercio + "/:id", (req, res) => {
    getController(pedidoController).eliminar(req, res);
  });

  router.put(pathComercio + "/:id", (req, res) => {
    getController(pedidoController).actualizar(req, res);
  });

  router.use(resourceErrorHandler);

  return router;
}