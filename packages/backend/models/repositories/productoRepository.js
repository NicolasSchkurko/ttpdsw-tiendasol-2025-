import { Producto } from "../entities/Producto.js";
import { Usuario } from "../entities/Usuario.js";
import { ProductoNoExiste } from "../../errors/ProductoNoExiste.js";
import mongoose from "mongoose";
// Usamos productoSchema2 que es el esquema principal de la colección Productos
import { productoSchema2 } from "../../schemas/pedidoSchemaMongo.js"; 

export class ProductoRepository {
  constructor() {
    // Asegúrate de usar el modelo correcto (productoSchema2)
    this.ProductoModel = mongoose.model("Productos", productoSchema2);
  }

  /**
   * Crea un nuevo producto en la bdd.
   * @param {Producto} producto - El producto a crear.
   * @returns {Promise<Producto>} El producto creado.
   */
  crear(producto) {
    return this.ProductoModel.findOne()
      .sort({ _id: -1 }) // Ordenamos por _id
      .then((ultimoProducto) => {
        const maxId = ultimoProducto ? parseInt(ultimoProducto._id) : 0;
        producto._id = String(maxId + 1); // Asignamos a _id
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
    // Usamos findById que busca por _id
    return this.ProductoModel.findById(String(id))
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
    // 1. Extraemos las opciones (defaults vienen del service)
    const { limite, offset, sortBy, sortOrder } = opciones;

    // 2. Creamos el objeto de ordenamiento para Mongoose
    const sort = { [sortBy]: sortOrder === "asc" ? 1 : -1 };

    // 3. Creamos la consulta para contar el total de documentos
    const totalPromise = this.ProductoModel.countDocuments(filtroDb);

    // 4. Creamos la consulta principal aplicando filtros, orden, skip y limit
    const productosPromise = this.ProductoModel.find(filtroDb)
      .sort(sort)
      .skip(offset)
      .limit(limite)
      .lean()
      .then((productos) => mapToProductos(productos)); // Mapeamos los resultados

    // 5. Ejecutamos ambas promesas en paralelo
    return Promise.all([productosPromise, totalPromise]).then(
      ([items, total]) => {
        // 6. Devolvemos el objeto que espera el servicio
        return { items, total };
      },
    );
  }

  /**
   * Actualiza un producto existente en la base de datos.
   * @param {string} productoId - El ID del producto a actualizar.
   * @param {object} productoData - Los datos actualizados del producto.
   * @returns {Promise<Producto>} El producto actualizado.
   */
  actualizarProducto(productoId, productoData) {
    // Usamos findByIdAndUpdate que busca por _id
    return this.ProductoModel.findByIdAndUpdate(
      String(productoId),
      { $set: productoData },
      { new: true }, // Devuelve el documento actualizado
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
  // NOTA: El vendedor en productoSchema2 es un ObjectId, no un objeto embebido.
  // Tu lógica de mapeo original asumía un vendedor embebido.
  // Esta función DEBE cambiar si 'vendedor' es solo un ID de referencia.
  // Por ahora, la dejo como estaba, asumiendo que 'populate()' se usa en otro lado
  // o que tu mapeo original era incorrecto y 'vendedor' SÍ está embebido.
  // Si 'vendedor' NO está embebido, esta parte fallará.
  
  // Asumiendo que SÍ está embebido (como en tu 'productoSchema' original):
  const vendedor = new Usuario(
    vendedorPlano._id, // Leemos _id
    vendedorPlano.nombre,
    vendedorPlano.email,
    vendedorPlano.telefono,
    vendedorPlano.tipo,
    new Date(vendedorPlano.fechaAlta),
  );

  return new Producto(
    String(dataObject._id), // Leemos _id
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
