import { Producto } from "../models/entities/Producto.js";
import {
  idParamSchema,
  crearProductoSchema,
} from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class ProductoService {
  constructor(productoRepository, usuarioRepository) {
    this.productoRepository = productoRepository;
    this.usuarioRepository = usuarioRepository;
  }

  /**
   * Valida los datos de la request, crea un DTO y maneja la creación de un producto.
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Producto>} El producto creado.
   */
  async crear(req) {
    const result = crearProductoSchema.safeParse(req.body);
    if (result.error) {
      throw new ErrorDeValidacion("body", result.error.errors);
    }

    const productoDto = result.data;

    // 1. Validar que el vendedor del producto existe.
    const vendedor = await this.usuarioRepository.buscarUsuario(
      productoDto.vendedorId,
    );
    if (vendedor.tipo !== "vendedor") {
      throw new Error(
        `El usuario con ID ${productoDto.vendedorId} no es un vendedor.`,
      );
    }

    // 2. Crear la entidad Producto con el vendedor.
    const nuevoProducto = new Producto(
      null, // El ID se asigna en el repositorio.
      vendedor,
      productoDto.titulo,
      productoDto.descripcion,
      productoDto.precioUnitario,
      productoDto.categorias,
      productoDto.moneda,
      productoDto.stock,
      productoDto.fotos,
      productoDto.disponible,
    );

    // 3. Persistir el producto.
    return await this.productoRepository.crear(nuevoProducto);
  }

  /**
   * Busca todos los productos, aplicando filtros si existen en la query.
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Producto[]>} Una lista de todos los productos.
   */
  async buscarTodos(req) {
    const { nombre, categoria, descripcion, precioMin, precioMax, vendedor } = req.query;
    const filtro = {};

    if (nombre) filtro["vendedor.nombre"] = nombre;
    if (categoria) filtro.categorias = { $in: [categoria] };
    if (descripcion) filtro["descripcion"] = descripcion;
    if (precioMin || precioMax) {
      filtro.precioUnitario = {};
      if (precioMin) filtro.precioUnitario.$gte = Number(precioMin);
      if (precioMax) filtro.precioUnitario.$lte = Number(precioMax);
    }
    if (vendedor) filtro["vendedor.id"] = vendedor;

    return await this.productoRepository.buscarTodos(filtro);
  }

  /**
   * Valida el ID de la request y busca un producto.
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Producto>} El producto encontrado.
   */
  async buscarPorId(req) {
    const resultParams = idParamSchema.safeParse(req.params);
    if (resultParams.error) {
      throw new ErrorDeValidacion("params", resultParams.error.errors);
    }

    const { id } = resultParams.data;
    return this.productoRepository.buscarProducto(id);
  }

  /**
   * Busca un producto por su ID. Diseñado para ser llamado por otros servicios.
   * @param {string} id - El ID del producto a buscar.
   * @returns {Promise<Producto>} El producto encontrado.
   */
  async buscarProductoPorId(id) {
    return this.productoRepository.buscarProducto(id);
  }
}

