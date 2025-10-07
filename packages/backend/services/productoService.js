import { Producto } from "../models/entities/Producto.js";

export class ProductoService {
  constructor(productoRepository, usuarioService) {
    this.productoRepository = productoRepository;
    this.usuarioService = usuarioService;
  }

  /**
   * Valida los datos del DTO y maneja la creación de un producto.
   * @param {object} productoDto - DTO con los datos para crear un producto.
   * @returns {Promise<Producto>} El producto creado.
   */
  async crear(productoDto) {
    // 1. Validar que el vendedor del producto existe.
    const vendedor = await this.usuarioService.buscarUsuarioPorId(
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
   * @param {object} req - El objeto de la request de Express que contiene los query params.
   * @returns {Promise<Producto[]>} Una lista de todos los productos.
   */
  async buscarTodos(filtros = {}) {
    const {
      titulo,
      categoria,
      descripcion,
      precioMin,
      precioMax,
      vendedor,
      pagina,
      limite,
    } = filtros;
    const filtroDb = {};

    if (titulo) filtroDb["titulo"] = titulo;
    if (categoria) filtroDb.categorias = { $in: [categoria] };
    if (descripcion) filtroDb["descripcion"] = descripcion;
    if (precioMin || precioMax) {
      filtroDb.precioUnitario = {};
      if (precioMin) filtroDb.precioUnitario.$gte = Number(precioMin);
      if (precioMax) filtroDb.precioUnitario.$lte = Number(precioMax);
    }
    if (vendedor) filtroDb["vendedor.id"] = vendedor;

    return await this.productoRepository.buscarTodos(filtroDb, {
      pagina: Number(pagina),
      limite: Number(limite),
    });
  }

  /**
   * Busca un producto por su ID.
   * @param {string} id - El ID del producto a buscar.
   * @returns {Promise<Producto>} El producto encontrado.
   */
  async buscarPorId(id) {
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
