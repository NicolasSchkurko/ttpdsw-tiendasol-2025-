import { Producto } from "../models/entities/Producto.js";
import { NoEsVendedor } from "../errors/NoEsVendedor.js";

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
  crear(productoDto) {
    // Validate that the seller exists
    return this.usuarioService
      .buscarUsuarioPorId(productoDto.vendedorId)
      .then((vendedor) => {
        if (vendedor.tipo !== "vendedor") {
          console.log(productoDto.vendedorId)

          throw new NoEsVendedor(productoDto.vendedorId)
        }

        // Create the Producto entity with the seller
        const nuevoProducto = new Producto(
          null, // The ID is assigned in the repository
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

        // Persist the product
        return this.productoRepository.crear(nuevoProducto);
      });
  }

  /**
   * Busca todos los productos, aplicando filtros si existen en la query.
   * @param {object} req - El objeto de la request de Express que contiene los query params.
   * @returns {Promise<Producto[]>} Una lista de todos los productos.
   */
  buscarTodos(filtros = {}) {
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

    return this.productoRepository.buscarTodos(filtroDb, {
      pagina: Number(pagina),
      limite: Number(limite),
    });
  }

  /**
   * Busca un producto por su ID.
   * @param {string} id - El ID del producto a buscar.
   * @returns {Promise<Producto>} El producto encontrado.
   */
  buscarPorId(id) {
    return this.productoRepository.buscarProducto(id);
  }

  /**
 * Actualiza un producto existente en la base de datos.
 * @param {string} productoId - El ID del producto a actualizar.
 * @param {object} productoData - Los datos actualizados del producto.
 * @returns {Promise<Producto>} El producto actualizado.
 */
  actualizar(productoId, productoData) {
    return this.productoRepository.buscarProducto(productoId).then((producto) => {
        if (!producto) {
            throw new Error(`El producto con ID ${productoId} no existe.`);
        }

        // Actualizar los campos del producto
        Object.assign(producto, productoData);

        // Persistir los cambios en la base de datos
        return this.productoRepository.actualizarProducto(productoId, producto.toJSON());
    });
}
}
