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

  async cancelar(id,pedidoDto) {
    const { usuarioId, motivo } = pedidoDto;

    const usuario = await this.usuarioService.buscarUsuarioPorId(usuarioId);

    return await this.pedidoRepository.cancelarPedido(
      pedidoId,
      usuario,
      motivo,
    );
  }

  async enviar(pedidoId,usuarioId) {
    const usuario = await this.usuarioService.buscarUsuarioPorId(
      usuarioId,
    );

    return await this.pedidoRepository.enviarPedido(
      pedidoId,
      usuario,
    );
  }

  async consultar(id) {
    return this.pedidoRepository.buscarPedido(id);
  }

  async buscarTodos() {
    return this.pedidoRepository.buscarTodos();
  }
}

