import fs from "node:fs/promises";
import path from "node:path";
import { Producto } from "../entities/Producto.js";
import { Usuario } from "../entities/Usuario.js";
import { ProductoNoExiste } from "../../errors/ProductoNoExiste.js";

export class ProductoRepository {
  static productoPath = path.join("data", "productos.json");

  /**
   * Busca un producto por su ID.
   * @param {string} id - El ID del producto a buscar.
   * @returns {Promise<Producto>} El producto encontrado.
   * @throws {ProductoNoExiste} Si no se encuentra el producto.
   */
  async buscarProducto(id) {
    const productos = await this.buscarTodos();
    const productoBuscado = productos.find((p) => String(p.id) === String(id));

    if (!productoBuscado) {
      throw new ProductoNoExiste(id);
    }

    return productoBuscado;
  }

  /**
   * Devuelve todos los productos, mapeados a instancias de la clase Producto.
   * @returns {Promise<Producto[]>} Un array con todos los productos.
   */
  async buscarTodos() {
    const data = await fs.readFile(ProductoRepository.productoPath, "utf-8");
    const dataObjects = JSON.parse(data);
    return mapToProductos(dataObjects);
  }
}

/**
 * Mapea un objeto de datos de producto a una instancia de la clase Producto.
 * @param {object} dataObject - El objeto de datos crudos.
 * @returns {Producto} Una instancia de Producto.
 */
function mapToProducto(dataObject) {
  // El vendedor es un objeto anidado que también necesita ser instanciado.
  const vendedorPlano = dataObject.vendedor;
  const vendedor = new Usuario(
    vendedorPlano.id,
    vendedorPlano.nombre,
    vendedorPlano.email,
    vendedorPlano.telefono,
    vendedorPlano.tipo,
    new Date(vendedorPlano.fechaAlta),
  );

  // El constructor de Producto espera el precio como 'precioUnitario'.
  return new Producto(
    String(dataObject.id),
    vendedor,
    dataObject.titulo,
    dataObject.descripcion,
    dataObject.precio, // El JSON tiene 'precio', la clase podría esperar 'precioUnitario'.
    dataObject.categorias,
    dataObject.moneda,
    dataObject.stock,
    dataObject.fotos,
    dataObject.disponible,
  );
}

/**
 * Mapea un array de objetos de datos a un array de instancias de Producto.
 * @param {Array<object>} dataObjects - El array de objetos de datos.
 * @returns {Array<Producto>} Un array de instancias de Producto.
 */
function mapToProductos(dataObjects) {
  return dataObjects.map(mapToProducto);
}
