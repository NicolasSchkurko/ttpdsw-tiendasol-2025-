import { Producto } from "../entities/Producto.js";
import { Usuario } from "../entities/Usuario.js";
import { ProductoNoExiste } from "../../errors/ProductoNoExiste.js";
import mongoose from "mongoose";
import { productoSchema } from "../../schemas/pedidoSchemaMongo.js";

export class ProductoRepository {
  constructor() {
    this.ProductoModel = mongoose.model("Productos", productoSchema);
  }

  /**
   * Crea un nuevo producto en la bdd.
   * @param {Producto} producto - El producto a crear.
   * @returns {Promise<Producto>} El producto creado.
   */
  crear(producto) {
    return this.ProductoModel.findOne()
      .sort({ id: -1 })
      .then((ultimoProducto) => {
        const maxId = ultimoProducto ? parseInt(ultimoProducto.id) : 0;
        producto.id = String(maxId + 1);
        return this.ProductoModel.create(producto.toJSON());
      })
      .then((newProduct) => {
        return mapToProducto(newProduct);
      });
  }

  /**
   * Busca un producto por su ID en Mongo.
   * @param {string} id - El ID del producto a buscar.
   * @returns {Promise<Producto>} El producto encontrado.
   * @throws {ProductoNoExiste} Si no se encuentra el producto.
   */
  buscarProducto(id) {
    return this.ProductoModel.findOne({ id: String(id) })
      .lean()
      .then((productoBuscado) => {
        if (!productoBuscado) {
          throw new ProductoNoExiste(id);
        }
        return mapToProducto(productoBuscado);
      });
  }

  /**
   * Devuelve todos los productos desde Mongo.
   * @param {object} filtroDb - Objeto con los criterios de busqueda.
   * @param {object} opcionesPaginacion - Opciones para la paginación.
   * @returns {Promise<Producto[]>} Un array con todos los productos.
   */
  buscarTodos(filtroDb, opcionesPaginacion = {}) {
    const { pagina = 1, limite } = opcionesPaginacion; // Valores predeterminados
    let query;

    if (!limite) {
      // Si no se proporciona un límite, devuelve todos los resultados
      query = this.ProductoModel.find(filtroDb);
    } else {
      const parsedLimite = parseInt(limite, 10);
      const parsedPagina = parseInt(pagina, 10);
      const skip = (parsedPagina - 1) * parsedLimite;
      query = this.ProductoModel.find(filtroDb).skip(skip).limit(parsedLimite);
    }

    return query.lean().then((productos) => {
      return mapToProductos(productos);
    });
  }

  /**
 * Actualiza un producto existente en la base de datos.
 * @param {string} productoId - El ID del producto a actualizar.
 * @param {object} productoData - Los datos actualizados del producto.
 * @returns {Promise<Producto>} El producto actualizado.
 */
  actualizarProducto(productoId, productoData) {
    return this.ProductoModel.findOneAndUpdate(
        { id: String(productoId) },
        { $set: productoData },
        { new: true } // Devuelve el documento actualizado
    )
    .lean()
    .then((productoActualizado) => {
        if (!productoActualizado) {
            throw new ProductoNoExiste(productoId);
        }
        return mapToProducto(productoActualizado);
    });
}

  connectDB(uri) {
    return mongoose
      .connect(uri)
      .then(() => console.log("Conectado a MongoDB desde ProductoRepository"))
      .catch((err) =>
        console.error("Error de conexión en ProductoRepository", err),
      );
  }
}

// --- Funciones de Mapeo ---

function mapToProducto(dataObject) {
  if (!dataObject) return null;

  const vendedorPlano = dataObject.vendedor;
  const vendedor = new Usuario(
    vendedorPlano.id,
    vendedorPlano.nombre,
    vendedorPlano.email,
    vendedorPlano.telefono,
    vendedorPlano.tipo,
    new Date(vendedorPlano.fechaAlta),
  );

  return new Producto(
    String(dataObject.id),
    vendedor,
    dataObject.titulo,
    dataObject.descripcion,
    dataObject.precioUnitario,
    dataObject.categorias,
    dataObject.moneda,
    dataObject.stock,
    dataObject.fotos,
    dataObject.disponible,
  );
}

function mapToProductos(dataObjects) {
  return dataObjects.map(mapToProducto);
}
