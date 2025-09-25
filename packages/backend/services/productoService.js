import { idSchema, crearProductoSchema } from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class ProductoService {
  constructor(productoRepository) {
    this.productoRepository = productoRepository;
  }

  /**
   * Maneja la creacion de un producto.
   * @param {object} productoDTO - El DTO con la informacion del producto.
   * @returns {Promise<Producto>} El producto recién creado.
   */
  async crear(productoDTO) {
    const result = crearProductoSchema.safeParse(productoDTO);
    if (result.error) {
      throw new ErrorDeValidacion("body");
    }
    // Lógica para crear producto
    return this.productoRepository.crear(result.data);
  }

  /**
   * Busca un producto por su ID.
   * @param {string} id - El ID del producto a buscar.
   * @returns {Promise<Producto>} El producto encontrado.
   */
  async buscarPorId(id) {
    const result = idSchema.safeParse(id);
    if (result.error) {
      throw new ErrorDeValidacion("params");
    }
    return this.productoRepository.buscarProducto(result.data);
  }

  /**
   * Devuelve todos los productos.
   * @returns {Promise<Producto[]>} Una lista de todos los productos.
   */
  async buscarTodos() {
    return this.productoRepository.buscarTodos();
  }
}

