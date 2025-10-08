import express from "express";
import { comercioErrorHandler } from "../middlewares/resourceErrorHandler.js";

const pathUsuario = "/usuarios";

/**
 * @swagger
 * components:
 *   schemas:
 *     Usuario:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: El ID autogenerado del usuario.
 *           example: "1"
 *         nombre:
 *           type: string
 *           description: Nombre completo del usuario.
 *           example: "Juan Perez"
 *         email:
 *           type: string
 *           description: Correo electrónico del usuario.
 *           example: "juan.perez@example.com"
 *         telefono:
 *           type: string
 *           description: Número de teléfono del usuario.
 *           example: "1122334455"
 *         tipo:
 *           type: string
 *           description: "Tipo de usuario: 'comprador', 'vendedor' o 'admin'."
 *           example: "comprador"
 *         fechaAlta:
 *           type: string
 *           format: date-time
 *           description: Fecha de alta del usuario.
 *   parameters:
 *     usuarioId:
 *       in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: string
 *       description: El ID del usuario.
 */
export default function usuarioRoutes(usuarioController, pathBase) {
  const router = express.Router();

  /**
   * @swagger
   * tags:
   *   name: Usuarios
   *   description: API para la gestión de usuarios
   */

  /**
   * @swagger
   * /usuarios:
   *   get:
   *     summary: Devuelve una lista de todos los usuarios
   *     tags: [Usuarios]
   *     responses:
   *       '200':
   *         description: Lista de usuarios obtenida exitosamente.
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Usuario'
   */
  router.get(
    `${pathBase}${pathUsuario}`,
    usuarioController.buscarTodos.bind(usuarioController),
  );

  /**
   * @swagger
   * /usuarios/{id}:
   *   get:
   *     summary: Devuelve un usuario seleccionado por su ID
   *     tags: [Usuarios]
   *     parameters:
   *       - $ref: '#/components/parameters/usuarioId'
   *     responses:
   *       '200':
   *         description: Usuario encontrado.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Usuario'
   *       '404':
   *         description: No se encontró el usuario.
   */
  router.get(
    `${pathBase}${pathUsuario}/:id`,
    usuarioController.buscarPorId.bind(usuarioController),
  );

  /**
   * @swagger
   * /usuarios:
   *   post:
   *     summary: Crea un nuevo usuario
   *     tags: [Usuarios]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               nombre:
   *                 type: string
   *               email:
   *                 type: string
   *               telefono:
   *                 type: string
   *               tipo:
   *                 type: string
   *     responses:
   *       '201':
   *         description: Usuario creado exitosamente.
   */
  router.post(`${pathBase}${pathUsuario}`
    , usuarioController.crear.bind(usuarioController));

  /**
   * @swagger
   * /usuarios/{id}/notificaciones:
   *   get:
   *     summary: Devuelve las notificaciones de un usuario específico
   *     tags: [Usuarios]
   *     parameters:
   *       - $ref: '#/components/parameters/usuarioId'
   *       - in: query
   *         name: estado
   *         schema:
   *           type: string
   *           enum: [leida, no-leida]
   *         description: Filtra las notificaciones por estado.
   *     responses:
   *       '200':
   *         description: Notificaciones obtenidas correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Notificacion'
   *       '404':
   *         description: No se encontró el usuario.
   */
  router.get(
    `${pathBase}${pathUsuario}/:id/notificaciones`,
    usuarioController.listarNotificaciones.bind(usuarioController)
  );

  router.use(comercioErrorHandler);

  return router;
}
