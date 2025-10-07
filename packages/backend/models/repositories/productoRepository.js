import { Producto } from "../entities/Producto.js";
import { Usuario } from "../entities/Usuario.js";
import { ProductoNoExiste } from "../../errors/ProductoNoExiste.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { productoSchema } from "../../schemas/pedidoSchemaMongo.js";

export class ProductoRepository {
  constructor() {
    this.mongoose = mongoose;
    this.ProductoModel = mongoose.model('Productos', productoSchema);
  }

  /**
   * Crea un nuevo producto en la bdd.
   * @param {Producto} producto - El producto a crear.
   * @returns {Promise<Producto>} El producto creado.
   */
  async crear(producto) {
    console.log("Objeto plano a guardar:", producto.toJSON());

    const ultimoProducto = await this.ProductoModel.findOne().sort({ id: -1 });
    const maxId = ultimoProducto ? parseInt(ultimoProducto.id) : 0;
    
    producto.id = String(maxId + 1);

    const mongooseProduct = new this.ProductoModel(producto.toJSON());
    const newProduct = await mongooseProduct.save();
    return mapToProducto(newProduct);
  }

  /**
   * Busca un producto por su ID en Mongo.
   * @param {string} id - El ID del producto a buscar.
   * @returns {Promise<Producto>} El producto encontrado.
   * @throws {ProductoNoExiste} Si no se encuentra el producto.
   */
  async buscarProducto(id) {
    const productoBuscado = await this.ProductoModel.findOne({ id: String(id) }).lean();

    if (!productoBuscado) {
      throw new ProductoNoExiste(id);
    }

    return mapToProducto(productoBuscado);
  }

  /**
   * Devuelve todos los productos desde Mongo.
   * @param {object} filtro - Objeto con los criterios de busqueda.
   * @returns {Promise<Producto[]>} Un array con todos los productos.
   */
  async buscarTodos(filtro) {
    const productos = await this.ProductoModel.find(filtro).lean();
    return mapToProductos(productos);
  }
  
  async connectDB(uri) {
    await mongoose.connect(uri)
      .then(() => console.log("Conectado a MongoDB desde ProductoRepository"))
      .catch((err) => console.error("Error de conexión en ProductoRepository", err));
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

