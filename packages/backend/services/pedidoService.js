import { Pedido } from "../models/entities/Pedido.js";
import { ItemPedido } from "../models/entities/ItemPedido.js";

export class PedidoService {
  constructor(
    pedidoRepository,
    usuarioService,
    productoService,
    notificacionService,
  ) {
    this.pedidoRepository = pedidoRepository;
    this.usuarioService = usuarioService;
    this.productoService = productoService;
    this.notificacionService = notificacionService;
  }

  /**
   * Crea un nuevo pedido a partir de un DTO.
   * @param {object} pedidoDto - DTO con los datos del pedido.
   * @returns {Promise<Pedido>} El pedido creado.
   */
  async crear(pedidoDto) {
    const comprador = await this.usuarioService.buscarUsuarioPorId(
      pedidoDto.compradorId,
    );

    const itemsPedidos = await Promise.all(
      pedidoDto.items.map(async (item) => {
        const producto = await this.productoService.buscarProductoPorId(
          item.productoId,
        );
        return new ItemPedido(producto, item.cantidad);
      }),
    );

    const nuevoPedido = new Pedido(
      null,
      comprador,
      itemsPedidos,
      pedidoDto.moneda,
      pedidoDto.direccionDeEntrega,
    );

    const pedidoCreado = await this.pedidoRepository.crear(nuevoPedido);

    await this.notificacionService.notificarPedidoCreado({
      vendedor: pedidoCreado.vendedor,
      comprador: pedidoCreado.comprador,
      items: pedidoCreado.itemsPedidos,
      total: pedidoCreado.total,
      direccion: pedidoCreado.direccionDeEntrega,
    });

    return pedidoCreado;
  }

  /**
   * Cancela un pedido existente.
   * @param {string} id - El ID del pedido a cancelar.
   * @param {object} pedidoDto - DTO con el ID del usuario y el motivo de la cancelación.
   * @returns {Promise<Pedido>} El pedido cancelado.
   */
  async cancelar(id, pedidoDto) {
    const { usuarioId, motivo } = pedidoDto;

    const usuario = await this.usuarioService.buscarUsuarioPorId(usuarioId);

    return await this.pedidoRepository.cancelarPedido(id, usuario, motivo);
  }

  /**
   * Marca un pedido como enviado.
   * @param {string} pedidoId - El ID del pedido.
   * @param {string} usuarioId - El ID del usuario que realiza la acción.
   * @returns {Promise<Pedido>} El pedido actualizado.
   */
  async enviar(pedidoId, usuarioId) {
    const usuario = await this.usuarioService.buscarUsuarioPorId(usuarioId);

    return await this.pedidoRepository.enviarPedido(pedidoId, usuario);
  }

  /**
   * Consulta un pedido por su ID.
   * @param {string} id - El ID del pedido a consultar.
   * @returns {Promise<Pedido>} El pedido encontrado.
   */
  async consultar(id) {
    return this.pedidoRepository.buscarPedido(id);
  }

  async buscarTodos(filtros = {}) {
    const { usuarioId, estado } = filtros;
    const filtroDb = {};

    if (usuarioId) {
      // Validamos que el usuario exista para evitar búsquedas innecesarias.
      await this.usuarioService.buscarUsuarioPorId(usuarioId);
      filtroDb["comprador.id"] = usuarioId;
    }

    if (estado) {
      filtroDb.estadoPedido = estado;
    }

    // El método del repositorio se encarga de aplicar el filtro si existe,
    // o de devolver todo si el objeto está vacío.
    return this.pedidoRepository.buscarTodos(filtroDb);
  }

}
