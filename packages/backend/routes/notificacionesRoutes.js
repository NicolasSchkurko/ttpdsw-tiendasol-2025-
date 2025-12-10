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
 *     NotificacionList:
 *       type: object
 *       properties:
 *         Notificaciones:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Notificacion'
 *         Total:
 *           type: number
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

  /**
 * @swagger
 * /notificaciones/no-leidas:
 *   get:
 *     summary: Lista de notificaciones no leídas
 *     tags: [Notificaciones]
 *     responses:
 *       '200':
 *         description: Lista de notificaciones no leídas con total.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/NotificacionList'
 */
  router.get(
    `${pathNotificacion}/no-leidas`,
    notificacionController.listarNoLeidas.bind(notificacionController),
  );

  /**
 * @swagger
 * /notificaciones/leidas:
 *   get:
 *     summary: Lista de notificaciones leídas
 *     tags: [Notificaciones]
 *     responses:
 *       '200':
 *         description: Lista de notificaciones leídas con total.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/NotificacionList'
 */
  router.get(
    `${pathNotificacion}/leidas`,
    notificacionController.listarLeidas.bind(notificacionController),
  );

  router.use(comercioErrorHandler);

  return router;
}
