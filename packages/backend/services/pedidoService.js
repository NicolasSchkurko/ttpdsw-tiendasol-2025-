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
  crear(pedidoDto) {
    const compradorPromise = this.usuarioService.buscarUsuarioPorId(
      pedidoDto.compradorId,
    );

    const itemsPedidosPromise = Promise.all(
      pedidoDto.items.map((item) =>
        this.productoService.buscarPorId(item.productoId).then((producto) => {
          // Reducir el stock del producto
          producto.reducirStock(item.cantidad);

          // Persistir los cambios en la base de datos
          return this.productoService
            .actualizar(producto.id, producto.toJSON())
            .then(() => new ItemPedido(producto, item.cantidad));
        }),
      ),
    );

    return Promise.all([compradorPromise, itemsPedidosPromise]).then(
      ([comprador, itemsPedidos]) => {
        const nuevoPedido = new Pedido(
          null,
          comprador,
          itemsPedidos,
          pedidoDto.moneda,
          pedidoDto.direccionDeEntrega,
        );

        return this.pedidoRepository.crear(nuevoPedido).then((pedidoCreado) => {
          return this.notificacionService
            .notificarPedidoCreado({
              vendedor: pedidoCreado.vendedor,
              comprador: pedidoCreado.comprador,
              items: pedidoCreado.itemsPedidos,
              total: pedidoCreado.total,
              direccion: pedidoCreado.direccionDeEntrega,
            })
            .then(() => pedidoCreado);
        });
      },
    );
  }

  /**
   * Cancela un pedido existente.
   * @param {string} id - El ID del pedido a cancelar.
   * @param {object} pedidoDto - DTO con el ID del usuario y el motivo de la cancelación.
   * @returns {Promise<Pedido>} El pedido cancelado.
   */
  cancelar(pedidoId, pedidoDto) {
    const { usuarioId, motivo } = pedidoDto;

    const usuarioPromise = this.usuarioService.buscarUsuarioPorId(usuarioId);

    return usuarioPromise.then((usuario) => {
      return this.pedidoRepository.cancelarPedido(pedidoId, usuario, motivo).then((pedidoCancelado) => {return this.notificacionService.notificarPedidoCancelado(pedidoCancelado).then(() => {return pedidoCancelado})});
    });
  }
  /**
   * Marca un pedido como enviado.
   * @param {string} pedidoId - El ID del pedido.
   * @param {string} usuarioId - El ID del usuario que realiza la acción.
   * @returns {Promise<Pedido>} El pedido actualizado.
   */
  enviar(pedidoId, usuarioId) {
    const usuarioPromise = this.usuarioService.buscarUsuarioPorId(usuarioId);

    return usuarioPromise.then((usuario) => {
      return this.pedidoRepository.enviarPedido(pedidoId, usuario).then((pedidoEnviado) => { return this.notificacionService.notificarPedidoEnviado(pedidoEnviado).then(() => {return pedidoEnviado})});
    });
  }

  /**
   * Consulta un pedido por su ID.
   * @param {string} id - El ID del pedido a consultar.
   * @returns {Promise<Pedido>} El pedido encontrado.
   */
  consultar(id) {
    return this.pedidoRepository.buscarPedido(id);
  }

  buscarTodos(filtros = {}) {
    const { usuarioId, estado, pagina, limite } = filtros;
    const filtroDb = {};

    let usuarioPromise = Promise.resolve();

    // Permite filtrar por id de usuario (comprador)
    if (usuarioId) {
      usuarioPromise = this.usuarioService
        .buscarUsuarioPorId(usuarioId)
        .then(() => {
          filtroDb["comprador.id"] = usuarioId;
        });
    }

    return usuarioPromise.then(() => {
      if (estado) {
        filtroDb.estadoPedido = estado;
      }

      return this.pedidoRepository.buscarTodos(filtroDb, {
        pagina: Number(pagina),
        limite: Number(limite),
      });
    });
  }
}
