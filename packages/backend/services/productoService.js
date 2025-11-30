import { Producto } from "../models/entities/Producto.js";
import { NoEsVendedor } from "../errors/NoEsVendedor.js";

export class ProductoService {
  // Eliminar producto
  eliminar(id) {
    return this.productoRepository.eliminar(id);
  }
  // Actualizar precio y stock
  actualizar(id, cambios) {
    return this.productoRepository.actualizar(id, cambios);
  }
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
          throw new NoEsVendedor(productoDto.vendedorId);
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
          productoDto.disponible
        );

        // Persist the product
        return this.productoRepository.crear(nuevoProducto);
      });
  }

    /**
   * Devuelve los productos paginados y el total.
   * @param {object} filtros - Filtros y paginación desde el controlador.
   * @returns {Promise<{ items: Producto[], paginacion: object }>}
   */
  async buscarTodos(filtros = {}) {
    const {
      titulo,
      categoria,
      descripcion,
      precioMin,
      precioMax,
      vendedor,
      pagina = 1, // Default página 1
      limite = 10, // Default 10 por página
      sortBy = "titulo", // Default ordenar por titulo
      sortOrder = "asc", // Default ascendente
    } = filtros;

    const filtroDb = {};

    // CORRECCIÓN IMPORTANTE: Usamos $regex para búsqueda parcial e insensible a mayúsculas
    if (titulo) {
      filtroDb["titulo"] = { $regex: titulo, $options: "i" };
    }

    if (categoria) filtroDb.categorias = { $in: [categoria] };
    
    // También aplicamos regex a descripción si quisieras buscar ahí
    if (descripcion) {
      filtroDb["descripcion"] = { $regex: descripcion, $options: "i" };
    }

    if (precioMin || precioMax) {
      filtroDb.precioUnitario = {};
      if (precioMin) filtroDb.precioUnitario.$gte = Number(precioMin);
      if (precioMax) filtroDb.precioUnitario.$lte = Number(precioMax);
    }
    
    if (vendedor) filtroDb["vendedor"] = vendedor; 

    const parsedPagina = Number(pagina) || 1;
    const parsedLimite = Number(limite) || 10;
    const offset = (parsedPagina - 1) * parsedLimite;

    const opcionesRepo = {
      limite: parsedLimite,
      offset,
      sortBy,
      sortOrder,
    };

    return await this.productoRepository
      .buscarTodos(filtroDb, opcionesRepo)
      .then(({ items, total }) => {
        return {
          items,
          paginacion: {
            total,
            pagina: parsedPagina,
            limite: parsedLimite,
            offset,
            totalPaginas: Math.ceil(total / parsedLimite),
          },
        };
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
    return this.productoRepository
      .buscarProducto(productoId)
      .then((producto) => {
        if (!producto) {
          throw new Error(`El producto con ID ${productoId} no existe.`);
        }

        // Actualizar los campos del producto
        Object.assign(producto, productoData);

        // Persistir los cambios en la base de datos
        return this.productoRepository.actualizarProducto(
          productoId,
          producto.toJSON()
        );
      });
  }

  validarVendedor(productoId, vendedorId) {
    return this.productoRepository
      .buscarProducto(productoId)
      .then((producto) => {
        return producto.vendedor === vendedorId;
      });
  }

  validarStock(productoId, cantidad) {
    return this.productoRepository
      .buscarProducto(productoId)
      .then((producto) => {
        return cantidad <= producto.stock;
      });
  }

  validarProducto(productoId, vendedorId, cantidad) {
    return this.productoRepository
      .buscarProducto(productoId)
      .then((producto) => {
        const vendedorOk = producto.vendedor === vendedorId;
        const stockOk = cantidad <= producto.stock;
        return vendedorOk && stockOk;
      });
  }

  getPrecioUnitario(productoId) {
    return this.productoRepository
      .buscarProducto(productoId)
      .then((producto) => {
        return producto.precioUnitario;
      });
  }

  obtenerIdVendedor(productoId) {
    return this.productoRepository
      .buscarProducto(productoId)
      .then((producto) => {
        return producto.vendedor;
      });
  }

  obtenerCategorias() {
    return this.productoRepository.obtenerCategoriasUnicas();
  }

  obtenerRangoPrecios() {
    return this.productoRepository.obtenerRangoPrecios();
  }

  /**
   * Valida una lista de productos y prepara los datos para crear un pedido.
   * @param {Array<{ productoId: number, cantidad: number }>} itemsDto
   * @returns {Promise<{ vendedorId: number, items: Array<{ productoId: number, cantidad: number, precioUnitario: number }> }>}
   */
  validarYPrepararItems(itemsDto) {
    if (!Array.isArray(itemsDto) || itemsDto.length === 0) {
      return Promise.reject(
        new Error("La lista de ítems está vacía o mal formada.")
      );
    }

    const primerProductoId = itemsDto[0].productoId;

    return this.productoRepository
      .buscarProducto(primerProductoId)
      .then((primerProducto) => {
        const vendedorId = primerProducto.vendedor;
        const validaciones = itemsDto.map((item) =>
          this.validarProducto(item.productoId, vendedorId, item.cantidad).then(
            (esValido) => {
              if (!esValido) {
                throw new Error(
                  `Producto ${item.productoId} inválido o sin stock suficiente.`
                );
              }
              return this.getPrecioUnitario(item.productoId).then(
                (precioUnitario) => ({
                  productoId: item.productoId,
                  cantidad: item.cantidad,
                  precioUnitario,
                })
              );
            }
          )
        );

        return Promise.all(validaciones).then((itemsValidados) => ({
          vendedorId,
          items: itemsValidados,
        }));
      });
  }
}