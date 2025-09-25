import { Pedido } from "../models/entities/Pedido.js";
import { ItemPedido } from "../models/entities/ItemPedido.js";

export class PedidoService {
  constructor(pedidoRepository, usuarioRepository, productoRepository, notificacionService) {
    this.pedidoRepository = pedidoRepository;
    this.usuarioRepository = usuarioRepository; //TODO usuario service, no el repo
    this.productoRepository = productoRepository; //TODO producto service, no el repo
    this.notificacionService = notificacionService;
  }

  /**
   * Maneja la creación de un nuevo pedido.
   * @param {object} pedidoDTO - El Data Transfer Object con la información del pedido.
   * @returns {Promise<Pedido>} El pedido recién creado.
   */
  async crear(pedidoDTO) {
    //  Buscar el objeto de usuario completo.
    const comprador = await this.usuarioRepository.buscarUsuario(
      pedidoDTO.compradorId,
    );

    // Busca cada producto y crea los objetos ItemPedido.
    const itemsPedidos = await Promise.all(
      pedidoDTO.items.map(async (item) => {
        const producto = await this.productoRepository.buscarProducto(
          item.productoId,
        );
        return new ItemPedido(producto, item.cantidad);
      }),
    );

    //Crea el Pedido
    const nuevoPedido = new Pedido(
      null, // El ID se asigna en el repo.
      comprador,
      itemsPedidos,
      pedidoDTO.moneda,
      pedidoDTO.direccionDeEntrega,
    );

    // Persistir el nuevo pedido.
    const pedido = await this.pedidoRepository.crear(nuevoPedido);

    await this.notificacionService.notificarPedidoCreado(
    pedido.vendedor, // o como obtengas el vendedor
    pedido.comprador,
    pedido.itemsPedidos,
    pedido.total,
    pedido.direccionDeEntrega
    );

    return pedido;
  }

  /**
   * Maneja la cancelación de un pedido.
   * @param {object} cancelacionDTO - El DTO con la información para la cancelación.
   * @returns {Promise<Pedido>} El pedido actualizado al estado "CANCELADO".
   */
  /**
   * Orquesta la cancelación de un pedido.
   * @param {object} cancelacionDTO - El DTO con la información para la cancelación.
   * @returns {Promise<Pedido>} El pedido actualizado al estado "CANCELADO".
   */
  async cancelar(cancelacionDTO) {
    // Validar que el usuario que cancela existe.
    const usuario = await this.usuarioRepository.buscarUsuario(
      cancelacionDTO.usuarioId,
    );

    // El repositorio se encarga de la lógica de buscar y actualizar el pedido.
    const pedidoCancelado = await this.pedidoRepository.cancelarPedido(
      cancelacionDTO.pedidoId,
      usuario,
      cancelacionDTO.motivo,
    );

    await this.notificacionService.notificarPedidoCancelado(
      pedidoCancelado.vendedor,
      pedidoCancelado.comprador,
      pedidoCancelado
    );

    return pedidoCancelado;
  }

  /**
   * Orquesta el envío de un pedido.
   * @param {object} envioDTO - El DTO con la información para el envío.
   * @returns {Promise<Pedido>} El pedido actualizado al estado "ENVIADO".
   */
  async enviar(envioDTO) {
    // Validar que el usuario que envía el pedido existe.
    const usuario = await this.usuarioRepository.buscarUsuario(
      envioDTO.usuarioId,
    );

    // El repositorio se encarga de la lógica de negocio y actualización.
    const pedidoEnviado = await this.pedidoRepository.enviarPedido(envioDTO.pedidoId, usuario);

    await this.notificacionService.notificarPedidoEnviado(
      pedidoEnviado.comprador,
      pedidoEnviado
    );

    return pedidoEnviado;
  }

  async consultar(id) {
    return await this.pedidoRepository.buscarPedido(id);
  }

  async buscarTodos() {
    return this.pedidoRepository.buscarTodos();
  }

  /**
   * Busca el historial de pedidos para un usuario concreto.
   * @param {string} usuarioId - El ID del usuario a consultar.
   * @returns {Promise<Pedido[]>} Una lista de los pedidos del usuario.
   */
  async buscarListaPorUsuario(usuarioId) {
    // 1. Validar que el usuario existe.
    await this.usuarioRepository.buscarUsuario(usuarioId);

    // 2. Si existe, buscar su historial.
    return this.pedidoRepository.historialUser(usuarioId);
  }
}
