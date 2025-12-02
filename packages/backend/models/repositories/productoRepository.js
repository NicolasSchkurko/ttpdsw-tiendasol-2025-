import { Producto } from "../entities/Producto.js";
import { ProductoNoExiste } from "../../errors/ProductoNoExiste.js";
import mongoose from "mongoose";
import { productoSchema2 } from "../../schemas/pedidoSchemaMongo.js";

export class ProductoRepository {
  constructor() {
    this.ProductoModel = mongoose.model("Productos", productoSchema2);
    this.crearIndices(); // Crear índices al inicializar
  }

  // Crear índices (funciona aunque ya tengas datos)
  async crearIndices() {
    try {
      // Índice por ID
      await this.ProductoModel.collection.createIndex({ id: 1 }, { unique: true });
      
      // Índices para ordenamiento
      await this.ProductoModel.collection.createIndex({ precioUnitario: 1 });
      await this.ProductoModel.collection.createIndex({ titulo: 1 });
      await this.ProductoModel.collection.createIndex({ stock: 1 });
      
      // Índices para categorías
      await this.ProductoModel.collection.createIndex({ categorias: 1 });
      
      // Índice compuesto (categoría + precio)
      await this.ProductoModel.collection.createIndex({ 
        categorias: 1, 
        precioUnitario: 1 
      });
      
      console.log("Indices de productos creados correctamente");
    } catch (error) {
      console.error("Error creando índices:", error);
    }
  }

  crear(producto) {
    return this.ProductoModel.findOne()
      .sort({ id: -1 })
      .lean()
      .then((ultimoProducto) => {
        const maxId = ultimoProducto ? ultimoProducto.id : 0;
        producto.id = maxId + 1;
        const plain = producto.toJSON();
        plain.vendedor = producto.vendedor.id;
        return this.ProductoModel.create(plain);
      })
      .then((newProduct) => mapToProducto(newProduct));
  }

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

  buscarTodos(filtroDb, opciones = {}) {
    const { limite, offset, sortBy, sortOrder } = opciones;
    const sort = { [sortBy]: sortOrder === "asc" ? 1 : -1 };
    const totalPromise = this.ProductoModel.countDocuments(filtroDb);

    const productosPromise = this.ProductoModel.find(filtroDb)
      .sort(sort)
      .skip(offset)
      .limit(limite)
      .allowDiskUse(true) 
      .lean()
      .then((productos) => mapToProductos(productos));

    return Promise.all([productosPromise, totalPromise]).then(
      ([items, total]) => {
        return { items, total };
      },
    );
  }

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
        console.log("Producto", productoId, "actualizado");
        return mapToProducto(productoActualizado);
      });
  }

  // Eliminar producto
  eliminar(id) {
    return this.ProductoModel.deleteOne({ id: Number(id) })
      .then((result) => {
        if (result.deletedCount === 0) throw new ProductoNoExiste(id);
        return true;
      });
  }

  // Actualizar precio y stock
  actualizar(id, cambios) {
    return this.ProductoModel.findOneAndUpdate(
      { id: Number(id) },
      {
        ...(cambios.precioUnitario !== undefined && { precioUnitario: cambios.precioUnitario }),
        ...(cambios.stock !== undefined && { stock: cambios.stock })
      },
      { new: true }
    ).lean()
    .then((productoActualizado) => {
      if (!productoActualizado) throw new ProductoNoExiste(id);
      return mapToProducto(productoActualizado);
    });
  }

  obtenerCategoriasUnicas() {
    return this.ProductoModel.distinct("categorias");
  }

  obtenerRangoPrecios() {
    return this.ProductoModel.aggregate([
      {
        $group: {
          _id: null,
          min: { $min: "$precioUnitario" },
          max: { $max: "$precioUnitario" },
        },
      },
    ]).then((resultado) => {
      if (resultado.length === 0) {
        return { min: 0, max: 0 };
      }

      const datos = resultado[0];

      return { 
        min: datos.min || 0, 
        max: datos.max || 0 
      };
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

  getPrecioUnitario(id) {
    return this.buscarProducto(id).then((producto) => producto.precioUnitario);
  }

  obtenerIdVendedor(productoId) {
    return this.buscarProducto(productoId).then(
      (producto) => producto.vendedor,
    );
  }

  validarStock(id, cantidad) {
    return this.buscarProducto(id).then(
      (producto) => cantidad <= producto.stock,
    );
  }

  validarVendedor(productoId, vendedorId) {
    return this.buscarProducto(productoId).then(
      (producto) => producto.vendedor === vendedorId,
    );
  }

  validarProducto(productoId, vendedorId, cantidad) {
    return this.buscarProducto(productoId).then((producto) => {
      const vendedorOk = producto.vendedor === vendedorId;
      const stockOk = cantidad <= producto.stock;
      return vendedorOk && stockOk;
    });
  }
}

// --- Funciones de Mapeo ---

function mapToProducto(dataObject) {
  if (!dataObject) return null;

  return new Producto(
    dataObject.id,
    dataObject.vendedor,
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