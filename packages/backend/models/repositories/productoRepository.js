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
      .lean()
      .then((ultimoProducto) => {
        const maxId = ultimoProducto ? ultimoProducto.id : 0; 
        producto.id = maxId + 1;
        return this.ProductoModel.create(producto.toJSON());
      })
      .then((newProduct) => mapToProducto(newProduct));
  }

  /**
   * Busca un producto por su ID en Mongo.
   * @param {number} id - El ID del producto a buscar.
   * @returns {Promise<Producto>} El producto encontrado.
   * @throws {ProductoNoExiste} Si no se encuentra el producto.
   */
  buscarProducto(id) {
    return this.ProductoModel.findOne({ id: id }) 
      .lean()
      .then((productoBuscado) => {
        if (!productoBuscado) {
          throw new ProductoNoExiste(id);
        }
        return mapToProducto(productoBuscado);
      });
  }

  /**
   * Devuelve los productos paginados y el total.
   * @param {object} filtroDb - Filtros de búsqueda.
   * @param {object} opciones - Opciones de paginación y orden.
   * @returns {Promise<{ items: Producto[], total: number }>}
   */
  buscarTodos(filtroDb, opciones = {}) {
    const { limite, offset, sortBy, sortOrder } = opciones;
    const sort = { [sortBy]: sortOrder === "asc" ? 1 : -1 };
    const totalPromise = this.ProductoModel.countDocuments(filtroDb);

    const productosPromise = this.ProductoModel.find(filtroDb)
      .sort(sort)
      .skip(offset)
      .limit(limite)
      .lean()
      .then((productos) => mapToProductos(productos));

    return Promise.all([productosPromise, totalPromise]).then(
      ([items, total]) => {
        return { items, total };
      },
    );
  }

  /**
   * Actualiza un producto existente en la base de datos.
   * @param {number} productoId - El ID del producto a actualizar.
   * @param {object} productoData - Los datos actualizados del producto.
   * @returns {Promise<Producto>} El producto actualizado.
   */
  actualizarProducto(productoId, productoData) {
    return this.ProductoModel.findOneAndUpdate(
      { id: productoId }, 
      { $set: productoData },
      { new: true },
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
    dataObject.id, 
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