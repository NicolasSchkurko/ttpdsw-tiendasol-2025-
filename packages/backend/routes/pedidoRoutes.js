import express from "express";
import { comercioErrorHandler } from "../middlewares/resourceErrorHandler.js";

const pathPedido = "/pedidos";

/**
 * @swagger
 * components:
 *   schemas:
 *     direccionSchema:
 *       type: object
 *       properties:
 *         calle:
 *           type: string
 *           description: Nombre de la calle.
 *           example: "Av. Libertador"
 *         altura:
 *           type: string
 *           description: Número o altura de la calle.
 *           example: "742"
 *         piso:
 *           type: string
 *           description: Piso del domicilio (opcional).
 *           example: "1"
 *         departamento:
 *           type: string
 *           description: Departamento del domicilio (opcional).
 *           example: "A"
 *         codigoPostal:
 *           type: string
 *           description: Código postal.
 *           example: "1234"
 *         ciudad:
 *           type: string
 *           description: Ciudad de entrega.
 *           example: "Springfield"
 *         provincia:
 *           type: string
 *           description: Provincia de entrega.
 *           example: "Buenos Aires"
 *         pais:
 *           type: string
 *           description: País de entrega.
 *           example: "Argentina"
 *     ItemPedido:
 *       type: object
 *       properties:
 *         productoId:
 *           type: string
 *           description: ID del producto.
 *           example: "1"
 *         cantidad:
 *           type: integer
 *           description: Cantidad del producto solicitado.
 *           example: 2
 *         precioUnitario:
 *           type: number
 *           description: Precio unitario.
 *           example: 2.2
 *         precioTotal:
 *           type: number
 *           description: precio unitario x cantidad.
 *           example: 4.4
 *     Pedido:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: ID autogenerado del pedido.
 *           example: 101
 *         compradorId:
 *           type: integer
 *           description: Id del usuario comprador.
 *           example: 101
 *         vendedorId:
 *           type: integer
 *           description: Id del vendedor.
 *           example: 102
 *         itemsPedidos:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/ItemPedido'
 *         total:
 *           type: number
 *           description: Costo total del pedido.
 *           example: 150.75
 *         moneda:
 *           type: string
 *           description: Tipo de moneda usada como pago.
 *           example: PESO_ARG
 *         direccionDeEntrega:
 *           type: object
 *           $ref: '#/components/schemas/direccionSchema'
 *         estadoPedido:
 *           type: string
 *           description: Estado actual del pedido.
 *           example: "PENDIENTE"
 *         fechaCreacion:
 *           type: string
 *           description: Fecha en la que se creo el pedido, autogenerado.
 *           example: "2025-10-08T01:50:14.211Z"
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
 *     RespuestaPedidosPaginados:
 *       type: object
 *       properties:
 *         pedidos:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Pedido'
 *         paginacion:
 *           $ref: '#/components/schemas/Paginacion'
 *   parameters:
 *     pedidoId:
 *       in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: string
 *       description: El ID del pedido.
 */

export default function pedidoRoutes(pedidoController) {
  const router = express.Router();

  /**
   * @swagger
   * tags:
   *   name: Pedidos
   *   description: API para la gestión de pedidos
   */

  /**
   * @swagger
   * /pedidos:
   *   get:
   *     summary: Devuelve una lista de pedidos, perimte el uso de filtros y paginación
   *     tags: [Pedidos]
   *     parameters:
   *       - in: query
   *         name: usuarioId
   *         schema:
   *           type: string
   *         description: Filtra los pedidos por el ID del comprador.
   *       - in: query
   *         name: estado
   *         schema:
   *           type: string
   *         description: Filtra los pedidos por su estado (ej. pendiente, enviado).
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
   *         description: Lista de pedidos obtenida exitosamente.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/RespuestaPedidosPaginados'
   */
  router.get(
    `${pathPedido}`,
    pedidoController.buscarTodos.bind(pedidoController),
  );

  /**
   * @swagger
   * /pedidos/{id}:
   *   get:
   *     summary: Devuelve un pedido específico por su ID
   *     tags: [Pedidos]
   *     parameters:
   *       - $ref: '#/components/parameters/pedidoId'
   *     responses:
   *       '200':
   *         description: Pedido encontrado.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Pedido'
   *       '404':
   *         description: No se encontró el pedido.
   */
  router.get(
    `${pathPedido}/:id`,
    pedidoController.consultar.bind(pedidoController),
  );

  /**
   * @swagger
   * /pedidos:
   *   post:
   *     summary: Crea un nuevo pedido
   *     tags: [Pedidos]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               compradorId:
   *                 type: string
   *               direccionDeEntrega:
   *                 $ref: '#/components/schemas/direccionSchema'  
   *               items:
   *                 type: array
   *                 items:
   *                   $ref: '#/components/schemas/ItemPedido'
   *               moneda:
   *                 type: string
   *               total:
   *                 type: number
 *     responses:
 *       '200':
 *         description: Pedido cancelado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: Pedido creado exitosamente.
   */
  router.post(pathPedido, pedidoController.crear.bind(pedidoController));

/**
 * @swagger
 * /pedidos/{id}/cancelar:
 *   post:
 *     summary: Cancela un pedido
 *     tags: [Pedidos]
 *     parameters:
 *       - $ref: '#/components/parameters/pedidoId'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               usuarioId:
 *                 type: string
 *                 description: ID del usuario que realiza la cancelación.
 *     responses:
 *       '200':
 *         description: Pedido cancelado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: Pedido cancelado exitosamente.
 *                 pedidoID:
 *                   type: integer
 *                   example: 1
 *                 nuevoEstado:
 *                   type: string
 *                   example: CANCELADO
 */
  router.post(
    `${pathPedido}/:id/cancelar`,
    pedidoController.cancelar.bind(pedidoController),
  );

  /**
   * @swagger
   * /pedidos/{id}/enviar:
   *   post:
   *     summary: Marca un pedido como enviado
   *     tags: [Pedidos]
   *     parameters:
   *       - $ref: '#/components/parameters/pedidoId'
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               usuarioId:
   *                 type: string
   *                 description: ID del usuario (vendedor) que realiza el envío.
   *     responses:
   *       '200':
   *         description: Pedido enviado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: Pedido enviado exitosamente.
 *                 pedidoID:
 *                   type: integer
 *                   example: 1
 *                 nuevoEstado:
 *                   type: string
 *                   example: ENVIADO
   */
  router.post(
    `${pathPedido}/:id/enviar`,
    pedidoController.enviar.bind(pedidoController),
  );

    /**
   * @swagger
   * /pedidos/{id}/aceptar:
   *   post:
   *     summary: Marca un pedido como en proceso
   *     tags: [Pedidos]
   *     parameters:
   *       - $ref: '#/components/parameters/pedidoId'
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               usuarioId:
   *                 type: string
   *                 description: ID del usuario (vendedor) que acepto el pedido.
   *     responses:
   *       '200':
   *         description: Pedido aceptado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: Pedido aceptado exitosamente.
 *                 pedidoID:
 *                   type: integer
 *                   example: 1
 *                 nuevoEstado:
 *                   type: string
 *                   example: EN_PROCESO
   */
  router.post(
    `${pathPedido}/:id/aceptar`,
    pedidoController.aceptar.bind(pedidoController),
  );

    /**
   * @swagger
   * /pedidos/{id}/confirmar:
   *   post:
   *     summary: Marca un pedido como entregado
   *     tags: [Pedidos]
   *     parameters:
   *       - $ref: '#/components/parameters/pedidoId'
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               usuarioId:
   *                 type: string
   *                 description: ID del usuario (comprador) que recibió la entrega.
   *     responses:
   *       '200':
   *         description: Pedido confirmado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: Pedido confirmado exitosamente.
 *                 pedidoID:
 *                   type: integer
 *                   example: 1
 *                 nuevoEstado:
 *                   type: string
 *                   example: ENTREGADO
   */
  router.post(
    `${pathPedido}/:id/confirmar`,
    pedidoController.confirmar.bind(pedidoController),
  );

  router.use(comercioErrorHandler);

  return router;
}
