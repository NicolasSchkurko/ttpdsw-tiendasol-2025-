import { Producto } from "../models/entities/Producto.js";

export class ProductoService {
  constructor(productoRepository, usuarioRepository) {
    this.productoRepository = productoRepository;
    this.usuarioRepository = usuarioRepository; // Necesario para validar que exista el vendedor
  }

  /**
   * Maneja la creacion de un nuevo producto.
   * @param {object} productoDTO - El DTO con la informacion del producto.
   * @returns {Promise<Producto>} El producto creado.
   */
  async crear(productoDTO) {
    // 1. Validar que el vendedor del producto existe.
    const vendedor = await this.usuarioRepository.buscarUsuarioBD(productoDTO.vendedorId);

    console.log("Vendedor encontrado:", vendedor);

    if (vendedor.tipo !== "vendedor") {
      throw new Error(
        `El usuario con ID ${productoDTO.vendedorId} no es un vendedor.`,
      );
    }
    // Si el usuario no existe, buscarUsuario lanza un error que se propaga.

    // 2. Crear la entidad Producto con el vendedor.
    const nuevoProducto = new Producto(
      null, // El ID se asigna en el repositorio.
      vendedor._id,
      productoDTO.titulo,
      productoDTO.descripcion,
      productoDTO.precioUnitario,
      productoDTO.categorias,
      productoDTO.moneda,
      productoDTO.stock,
      productoDTO.fotos,
      productoDTO.disponible
    );

    // 3. Persistir el producto.
    return await this.productoRepository.crear(nuevoProducto);
  }

  /**
   * Busca un producto por su ID.
   * @param {string} id - El ID del producto.
   * @returns {Promise<Producto>} El producto encontrado.
   */
  async buscarProducto(id) {
    return await this.productoRepository.buscarProducto(id);
  }

  /**
   * Busca todos los productos.
   * @returns {Promise<Producto[]>} Una lista de todos los productos.
   */
  async buscarTodos(req) {
    
    const {nombre, categoria, descripcion, precioMin, precioMax, vendedor} = req.query
    const filtro = {}

    if(nombre) filtro["vendedor.nombre"] = nombre 
    if(categoria) filtro.categorias = {$in: [categoria]} // aunquese haya una categoria de ese tipo
    if(descripcion) filtro["descripcion"] = descripcion
    if (precioMin || precioMax) {
      filtro.precio = {}
      if (precioMin) filtro.precio.$gte = Number(precioMin)
      if (precioMax) filtro.precio.$lte = Number(precioMax)
    }
    if(vendedor) filtro["vendedor.id"] = vendedor
    console.log(filtro)

    return await this.productoRepository.buscarTodos(filtro);
  }
}

