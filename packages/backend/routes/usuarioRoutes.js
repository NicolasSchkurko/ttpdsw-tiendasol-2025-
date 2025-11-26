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
 *         contraseña:
 *           type: string
 *           description: Contraseña del usuario.
 *           example: "admin123"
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
 *     Notificacion:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: "notif_123"
 *         mensaje:
 *           type: string
 *           example: "Tu pedido ha sido enviado."
 *         estado:
 *           type: string
 *           enum: [leida, no-leida]
 *           example: "no-leida"
 *         fechaCreacion:
 *           type: string
 *           format: date-time
 *     Paginacion:
 *       type: object
 *       properties:
 *         total:
 *           type: integer
 *           description: Cantidad total de items.
 *           example: 100
 *         pagina:
 *           type: integer
 *           description: Página actual.
 *           example: 1
 *         limite:
 *           type: integer
 *           description: Límite de items por página.
 *           example: 10
 *         offset:
 *           type: integer
 *           description: Cantidad de items omitidos.
 *           example: 0
 *         totalPaginas:
 *           type: integer
 *           description: Cantidad total de páginas.
 *           example: 10
 *     RespuestaUsuariosPaginados:
 *       type: object
 *       properties:
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Usuario'
 *         paginacion:
 *           $ref: '#/components/schemas/Paginacion'
 *     RespuestaNotificacionesPaginadas:
 *       type: object
 *       properties:
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Notificacion'
 *         paginacion:
 *           $ref: '#/components/schemas/Paginacion'
 *   parameters:
 *     usuarioId:
 *       in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: string
 *       description: El ID del usuario.
 */
export default function usuarioRoutes(usuarioController) {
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
   *     parameters:
   *       - in: query
   *         name: pagina
   *         schema:
   *           type: integer
   *           default: 1
   *         description: Número de página para la paginación.
   *       - in: query
   *         name: limite
   *         schema:
   *           type: integer
   *           default: 10
   *         description: Cantidad de resultados por página.
   *       - in: query
   *         name: sortBy
   *         schema:
   *           type: string
   *           default: "fechaAlta"
   *         description: Campo por el cual ordenar.
   *       - in: query
   *         name: sortOrder
   *         schema:
   *           type: string
   *           default: "desc"
   *           enum: [asc, desc]
   *         description: Orden (ascendente o descendente).
   *     responses:
   *       '200':
   *         description: Lista de usuarios obtenida exitosamente.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/RespuestaUsuariosPaginados'
   */
  router.get(
    `${pathUsuario}`,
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
    `${pathUsuario}/:id`,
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
   *               email:
   *                 type: string
   *               nombre:
   *                 type: string
   *               password:
   *                 type: string
   *               telefono:
   *                 type: string
   *               tipo:
   *                 type: string
   *     responses:
   *       '201':
   *         description: Usuario creado exitosamente.
   */
  router.post(
    `${pathUsuario}`,
    usuarioController.crear.bind(usuarioController),
  );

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
   *       - in: query
   *         name: pagina
   *         schema:
   *           type: integer
   *           default: 1
   *         description: Número de página para la paginación.
   *       - in: query
   *         name: limite
   *         schema:
   *           type: integer
   *           default: 10
   *         description: Cantidad de resultados por página.
   *       - in: query
   *         name: sortBy
   *         schema:
   *           type: string
   *           default: "fechaCreacion"
   *         description: Campo por el cual ordenar.
   *       - in: query
   *         name: sortOrder
   *         schema:
   *           type: string
   *           default: "desc"
   *           enum: [asc, desc]
   *         description: Orden (ascendente o descendente).
   *     responses:
   *       '200':
   *         description: Notificaciones obtenidas correctamente.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/RespuestaNotificacionesPaginadas'
   *       '404':
   *         description: No se encontró el usuario.
   */
  router.get(
    `${pathUsuario}/:id/notificaciones`,
    usuarioController.listarNotificaciones.bind(usuarioController),
  );

  router.post(
    `${pathUsuario}/login`,
    usuarioController.login.bind(usuarioController),
  );

  router.use(comercioErrorHandler);

  return router;
}
