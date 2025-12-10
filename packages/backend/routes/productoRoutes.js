
import express from "express";
import { comercioErrorHandler } from "../middlewares/resourceErrorHandler.js";
import multer from "multer";

const storage = multer.memoryStorage();
const upload = multer({ storage });
const pathProducto = "/productos";

/**
 * @swagger
 * components:
 *   schemas:
 *     Foto:
 *       type: object
 *       properties:
 *         datos:
 *           type: string
 *           description: Codificacion base64 de la imagen.
 *           Example: iVBORw0KGgoAAAANSUhEUgAAAqMAAAQ7CAYAAAC7eqd8AAAACXBIW...
 *         tipoMime:
 *           type: string
 *           description: Formato del contenido.
 *           Example: "image/png"
 *         nombre:
 *           type: string
 *           description: Nombre de mi imagen.
 *           Example: "imagen_2025-11-19_123733888.png"
 *     Producto:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: El ID autogenerado del producto.
 *           example: "25"
 *         vendedor:
 *           type: object
 *           description: Objeto del usuario vendedor que publicó el producto.
 *         titulo:
 *           type: string
 *           description: Título del producto.
 *           example: "Laptop Gamer"
 *         descripcion:
 *           type: string
 *           description: Descripción detallada del producto.
 *           example: "Laptop con procesador i7 y 16GB de RAM"
 *         precioUnitario:
 *           type: number
 *           description: Precio del producto.
 *           example: 1200.50
 *         categorias:
 *           type: array
 *           items:
 *             type: string
 *           example: ["electronica", "computacion"]
 *         stock:
 *           type: integer
 *           description: Cantidad de unidades disponibles.
 *           example: 15
 *         fotos:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Foto'
 *         disponible:
 *           type: boolean
 *           description: Disponibilidad del producto.
 *           example: true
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
 *     RespuestaProductosPaginados:
 *       type: object
 *       properties:
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Producto'
 *         paginacion:
 *           $ref: '#/components/schemas/Paginacion'
 *   parameters:
 *     productoId:
 *       in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: string
 *       description: El ID del producto.
 */
export default function productoRoutes(productoController) {
  const router = express.Router();

  /**
   * @swagger
   * tags:
   *   name: Productos
   *   description: API para la gestión de productos
   */

  /**
   * @swagger
   * /productos:
   *   get:
   *     summary: Devuelve una lista de productos, permite el uso de filtros y paginación
   *     tags: [Productos]
   *     parameters:
   *       - in: query
   *         name: categoria
   *         schema:
   *           type: string
   *         description: Filtra los productos por una categoría específica.
   *       - in: query
   *         name: precioMin
   *         schema:
   *           type: number
   *         description: Filtra productos con un precio mínimo.
   *       - in: query
   *         name: precioMax
   *         schema:
   *           type: number
   *         description: Filtra productos con un precio máximo.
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
   *           default: "titulo"
   *         description: Campo por el cual ordenar.
   *       - in: query
   *         name: sortOrder
   *         schema:
   *           type: string
   *           default: "asc"
   *           enum: [asc, desc]
   *         description: Orden (ascendente o descendente).
   *     responses:
   *       '200':
   *         description: Lista de productos obtenida exitosamente.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/RespuestaProductosPaginados'
   */
  router.get(
    `${pathProducto}`,
    productoController.buscarTodos.bind(productoController),
  );

      /**
   * @swagger
   * /productos/categorias:
   *  get:
   *    summary: Devuelve la lista de categorías únicas de los productos
   *    tags: [Productos]
   *    responses:
   *      '200':
   *        description: Lista de categorías obtenida exitosamente.
   *        content:
   *          application/json:
   *            schema:
   *              type: array
   *              items:
   *                type: string
   *                example: ["Tecnología", "Hogar", "Indumentaria"]
   */
  router.get(
    `${pathProducto}/categorias`,
    productoController.obtenerCategorias.bind(productoController)
  );

    /**
   * @swagger
   * /productos/precios/rango:
   *  get:
   *    summary: Devuelve el precio mínimo y máximo de todos los productos
   *    tags: [Productos]
   *    responses:
   *      '200':
   *        description: Rango de precios obtenido exitosamente.
   *        content:
   *          application/json:
   *            schema:
   *              type: object
   *              properties:
   *                min:
   *                  type: number
   *                  description: Precio mínimo encontrado.
   *                  example: 100
   *                max:
   *                  type: number
   *                  description: Precio máximo encontrado.
   *                  example: 50000
   */
  router.get(
    `${pathProducto}/precios/rango`,
    productoController.obtenerRangoPrecios.bind(productoController)
  );

  /**
   * @swagger
   * /productos/{id}:
   *   get:
   *     summary: Devuelve un producto según su ID
   *     tags: [Productos]
   *     parameters:
   *       - $ref: '#/components/parameters/productoId'
   *     responses:
   *       '200':
   *         description: Producto encontrado.
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Producto'
   *       '404':
   *         description: No se encontró el producto.
   */
  router.get(
    `${pathProducto}/:id`,
    productoController.buscarPorId.bind(productoController),
  );

  /**
   * @swagger
   * /productos:
   *   post:
   *     summary: Crea un nuevo producto
   *     tags: [Productos]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               vendedorId:
   *                 type: string
   *               titulo:
   *                 type: string
   *               descripcion:
   *                 type: string
   *               precioUnitario:
   *                 type: number
   *               moneda:
   *                 type: string
   *               categorias:
   *                 type: array
   *                 items:
   *                   type: string
   *               stock:
   *                 type: integer
   *               fotos:
   *                 type: array
   *                 items:
   *                   $ref: '#/components/schemas/Foto'
   *               disponible:
   *                 type: boolean
   *     responses:
   *       '201':
   *         description: Producto creado exitosamente.
   */
  router.post(
    `${pathProducto}`,
    productoController.crear.bind(productoController),
  );

  router.post(
    `${pathProducto}/con-imagenes`,
    upload.array("imagenes"),
    async (req, res, next) => {
      try {
        const {
          vendedorId,
          titulo,
          descripcion,
          precioUnitario,
          categorias,
          moneda,
          stock,
          disponible,
        } = req.body;
        console.log("vendedorId recibido:", vendedorId);

        const fotos = req.files.map((file) => ({
          datos: file.buffer,
          tipoMime: file.mimetype,
          nombre: file.originalname,
        }));

        let categoriasParsed = [];
        try {
          categoriasParsed = JSON.parse(categorias);
        } catch (e) {
          console.warn("No se pudo parsear categorias:", categorias);
        }

        const productoDto = {
          vendedorId,
          titulo,
          descripcion,
          precioUnitario: Number(precioUnitario),
          categorias: categoriasParsed,
          moneda,
          stock: Number(stock),
          disponible: disponible === "true",
          fotos,
        };

        const productoCreado =
          await productoController.productoService.crear(productoDto);

        res.status(201).json({
          message: "Producto creado correctamente.",
          productoId: productoCreado.id,
        });
      } catch (err) {
        next(err);
      }
    },
  );

  /**
   * @swagger
   * /productos/{id}:
   *   delete:
   *     summary: Elimina un producto por ID
   *     tags: [Productos]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID del producto a eliminar
   *     responses:
   *       '200':
   *         description: Producto eliminado exitosamente.
   */
  router.delete(
    `${pathProducto}/:id`,
    productoController.eliminar.bind(productoController)
  );


  /**
   * @swagger
   * /productos/{id}:
   *   put:
   *     summary: Actualiza un producto
   *     tags: [Productos]
   *     parameters:
   *       - $ref: '#/components/parameters/productoId'
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               precioUnitario:
   *                 type: number
   *                 description: Nuevo precio para el producto.
   *               stock:
   *                 type: number
   *                 description: Nuevo stock.
   *     responses:
   *       '200':
   *         description: Pedido actualizado exitosamente.
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   description: Producto actualizado correctamente.
   *                 producto:
   *                   $ref: '#/components/schemas/Producto'
   */
  router.put(
    `${pathProducto}/:id`,
    productoController.actualizar.bind(productoController)
  );

  router.use(comercioErrorHandler);

  return router;
}
