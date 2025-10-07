import { Producto } from "../entities/Producto.js";
import { Usuario } from "../entities/Usuario.js";
import { ProductoNoExiste } from "../../errors/ProductoNoExiste.js";

import mongoose from "mongoose";
import dotenv from "dotenv";
import { productoSchema2 } from "../../schemas/pedidoSchemaMongo.js";

dotenv.config();

export class ProductoRepository {
  constructor() {
    this.mongoose = mongoose;
    this.ur = process.env.DB_USERS_URI;
    this.ProductoModel = mongoose.model('Productos', productoSchema2, 'Productos');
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
    const productoBuscado = await this.ProductoModel.findOne({ id: String(id) }, { _id: 0 }).lean();

    if (!productoBuscado) {
      throw new ProductoNoExiste(id);
    }

    const respuesta = mapToProducto(productoBuscado)

    return respuesta;
  }

  /**
   * Devuelve todos los productos desde Mongo.
   * @returns {Promise<Producto[]>} Un array con todos los productos.
   */
  async buscarTodos(filtro) {
    const productos = await this.ProductoModel.find(filtro, { _id: 0 }).lean();
    return mapToProductos(productos);
  }

  async buscarProductoBD(productoId) {
    return await this.ProductoModel.findOne({ id: productoId });
  }

  async connectDB() {
    this.mongoose.connect(this.ur)
      .then(() => { console.log("Conectado a MongoDB de Productos Repo"); })
      .catch((err) => { console.error("Error de conexion en Productos Repo", err); });
  }
}

// --- Funciones de Mapeo ---

function mapToProducto(dataObject) {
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
    dataObject.precio,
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
