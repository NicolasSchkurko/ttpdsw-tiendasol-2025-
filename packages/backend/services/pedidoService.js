import { Pedido } from "../models/entities/Pedido.js";
import { ItemPedido } from "../models/entities/ItemPedido.js";
import {
  crearPedidoSchema,
  cancelarPedidoSchema,
  enviarPedidoSchema,
  idParamSchema,
} from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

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

  async crear(req) {
    const resultBody = crearPedidoSchema.safeParse(req.body);
    if (resultBody.error) {
      throw new ErrorDeValidacion("body", resultBody.error.errors);
    }
    const pedidoDto = resultBody.data;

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

  async cancelar(req) {
    const resultParams = idParamSchema.safeParse(req.params);
    if (resultParams.error) throw new ErrorDeValidacion("params", resultParams.error.errors);

    const resultBody = cancelarPedidoSchema.safeParse(req.body);
    if (resultBody.error) throw new ErrorDeValidacion("body", resultBody.error.errors);

    const { id: pedidoId } = resultParams.data;
    const { usuarioId, motivo } = resultBody.data;

    const usuario = await this.usuarioService.buscarUsuarioPorId(usuarioId);

    return await this.pedidoRepository.cancelarPedido(
      pedidoId,
      usuario,
      motivo,
    );
  }

  async enviar(req) {
    const resultParams = idParamSchema.safeParse(req.params);
    if (resultParams.error) throw new ErrorDeValidacion("params", resultParams.error.errors);

    const resultBody = enviarPedidoSchema.safeParse(req.body);
    if (resultBody.error) throw new ErrorDeValidacion("body", resultBody.error.errors);
    
    const { id: pedidoId } = resultParams.data;
    const { usuarioId } = resultBody.data;

    const usuario = await this.usuarioService.buscarUsuarioPorId(
      usuarioId,
    );

    return await this.pedidoRepository.enviarPedido(
      pedidoId,
      usuario,
    );
  }

  async consultar(req) {
    const resultParams = idParamSchema.safeParse(req.params);
    if (resultParams.error) throw new ErrorDeValidacion("params", resultParams.error.errors);

    const { id } = resultParams.data;
    return this.pedidoRepository.buscarPedido(id);
  }

  async buscarTodos() {
    return this.pedidoRepository.buscarTodos();
  }
}

