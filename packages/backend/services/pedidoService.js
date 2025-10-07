import { Pedido } from "../models/entities/Pedido.js";
import { ItemPedido } from "../models/entities/ItemPedido.js";

export class PedidoService {
  constructor(pedidoRepository, usuarioRepository, productoRepository) {
    this.pedidoRepository = pedidoRepository;
    this.usuarioRepository = usuarioRepository;
    this.productoRepository = productoRepository;
  }

  /**
   * Maneja la creación de un nuevo pedido.
   * @param {object} pedidoDTO - El Data Transfer Object con la información del pedido.
   * @returns {Promise<Pedido>} El pedido recién creado.
   */
  async crear(pedidoDTO) {
    // 1. Buscar el objeto de usuario completo (comprador).
    const comprador = await this.usuarioRepository.buscarUsuarioBD(pedidoDTO.compradorId,);

    console.log("Comprador encontrado:", comprador);

    // 2. Busca cada producto y crea los objetos ItemPedido.
    const itemsPedidos = await Promise.all(
      pedidoDTO.items.map(async (item) => {
        const producto = await this.productoRepository.buscarProductoBD(item.productoId);
        console.log("Producto encontrado para item:", producto);
        const vendedor = await this.usuarioRepository.buscarUsuarioMongo(producto.vendedor);
        console.log("Vendedor ID encontrado para producto:", vendedor);
        return new ItemPedido(producto.id, item.cantidad, vendedor.id, producto.precioUnitario);
      }),
    );

    // 3. Crea la entidad Pedido con los objetos completos.
    const nuevoPedido = new Pedido(
      null, // El ID se asigna en el repositorio.
      comprador._id,
      itemsPedidos,
      pedidoDTO.moneda,
      pedidoDTO.direccionDeEntrega,
    );
    
    // 4. Persistir el nuevo pedido a través del repositorio.
    return await this.pedidoRepository.crear(nuevoPedido);
  }

  /**
   * Maneja la cancelación de un pedido.
   * @param {object} cancelacionDTO - El DTO con la información para la cancelación.
   * @returns {Promise<Pedido>} El pedido actualizado al estado "CANCELADO".
   */
  async cancelar(cancelacionDTO) {
    // Validar que el usuario que cancela existe.
    const usuario = await this.usuarioRepository.buscarUsuario(
      cancelacionDTO.usuarioId,
    );

    // El repositorio se encarga de la lógica de buscar y actualizar el pedido.
    return await this.pedidoRepository.cancelarPedido(
      cancelacionDTO.pedidoId,
      usuario,
      cancelacionDTO.motivo,
    );
  }

  /**
   * Maneja el envío de un pedido.
   * @param {object} envioDTO - El DTO con la información para el envío.
   * @returns {Promise<Pedido>} El pedido actualizado al estado "ENVIADO".
   */
  async enviar(envioDTO) {
    // Validar que el usuario (vendedor) que envía el pedido existe.
    const usuario = await this.usuarioRepository.buscarUsuario(
      envioDTO.usuarioId,
    );

    // El repositorio se encarga de la lógica de negocio y actualización.
    return await this.pedidoRepository.enviarPedido(envioDTO.pedidoId, usuario);
  }

  /**
   * Busca un pedido por su ID.
   * @param {string} id - El ID del pedido.
   * @returns {Promise<Pedido>} El pedido encontrado.
   */
  async consultar(id) {
    return await this.pedidoRepository.buscarPedido(id);
  }

  /**
   * Busca todos los pedidos.
   * @returns {Promise<Pedido[]>} Una lista de todos los pedidos.
   */
  async buscarTodos() {
    return this.pedidoRepository.buscarTodos();
  }
}
