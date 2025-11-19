import express from "express";
import { comercioErrorHandler } from "../middlewares/resourceErrorHandler.js";

const pathNotificacion = `/notificaciones`;

/**
 * @swagger
 * components:
 *   schemas:
 *     Notificacion:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         usuarioDestino:
 *           $ref: '#/components/schemas/Usuario'
 *         mensaje:
 *           type: string
 *         leida:
 *           type: boolean
 *         fechaLeida:
 *           type: string
 *           format: date-time
 *         fechaAlta:
 *           type: string
 *           format: date-time
 *   parameters:
 *     notificacionId:
 *       in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: string
 *       description: El ID de la notificación.
 */

export default function notificacionRoutes(notificacionController) {
  const router = express.Router();

  /**
   * @swagger
   * tags:
   *   - name: Notificaciones
   *     description: API para la gestión de notificaciones
   */

  /**
   * @swagger
   * /notificaciones/{id}/leida:
   *   patch:
   *     summary: Marca una notificación como leída
   *     tags: [Notificaciones]
   *     parameters:
   *       - $ref: '#/components/parameters/notificacionId'
   *     responses:
   *       '200':
   *         description: Notificación marcada como leída.
   *       '404':
   *         description: No se encontró la notificación.
   */
  router.patch(
    `${pathNotificacion}/:id/leida`,
    notificacionController.marcarComoLeida.bind(notificacionController),
  );

  router.get(
    `${pathNotificacion}/no-leidas`,
    notificacionController.listarNoLeidas.bind(notificacionController),
  );

  router.get(
    `${pathNotificacion}/leidas`,
    notificacionController.listarLeidas.bind(notificacionController),
  );

  router.use(comercioErrorHandler);

  return router;
}
