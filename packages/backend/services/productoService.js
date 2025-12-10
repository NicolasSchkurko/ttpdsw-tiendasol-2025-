import { Producto } from "../models/entities/Producto.js";
import { NoEsVendedor } from "../errors/NoEsVendedor.js";

export class ProductoService {
  constructor(productoRepository, usuarioService) {
    this.productoRepository = productoRepository;
    this.usuarioService = usuarioService;
  }

  eliminar(id) {
    return this.productoRepository.eliminar(id);
  }

  actualizar(id, cambios) {
    return this.productoRepository.actualizar(id, cambios);
  }

  crear(productoDto) {
    return this.usuarioService
      .buscarUsuarioPorId(productoDto.vendedorId)
      .then((vendedor) => {
        if (vendedor.tipo !== "vendedor") {
          throw new NoEsVendedor(productoDto.vendedorId);
        }

        const nuevoProducto = new Producto(
          null,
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

        return this.productoRepository.crear(nuevoProducto);
      });
  }

  async buscarTodos(filtros = {}) {
    const {
      titulo,
      categoria,
      descripcion,
      precioMin,
      precioMax,
      vendedor,
      pagina = 1,
      limite = 10,
      sortBy = "titulo",
      sortOrder = "asc",
    } = filtros;

    const filtroDb = {};

    if (titulo) {
      filtroDb["titulo"] = { $regex: titulo, $options: "i" };
    }

    if (categoria) filtroDb.categorias = { $in: [categoria] };
    
    if (descripcion) {
      filtroDb["descripcion"] = { $regex: descripcion, $options: "i" };
    }

    if (precioMin !== undefined || precioMax !== undefined) {
      filtroDb.precioUnitario = {};

      if (precioMin !== undefined && precioMin !== null && precioMin !== "") {
        filtroDb.precioUnitario.$gte = Number(precioMin);
      }

      if (precioMax !== undefined && precioMax !== null && precioMax !== "") {
        filtroDb.precioUnitario.$lte = Number(precioMax);
      }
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

  buscarPorId(id) {
    return this.productoRepository.buscarProducto(id);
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