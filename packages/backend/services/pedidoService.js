import { Pedido } from "../models/entities/Pedido.js";
import { ItemPedido } from "../models/entities/ItemPedido.js";

export class PedidoService {
  constructor(pedidoRepository, usuarioService, productoService, notificacionService) {
    this.pedidoRepository = pedidoRepository;
    this.usuarioService = usuarioService;
    this.productoService = productoService;
    this.notificacionService = notificacionService;
  }

  crear(pedidoDto) {
    const compradorPromise = this.usuarioService.buscarUsuarioPorId(pedidoDto.compradorId);

    const itemsPreparadosPromise = this.productoService.validarYPrepararItems(pedidoDto.items);

    return Promise.all([compradorPromise, itemsPreparadosPromise])
      .then(([comprador, { vendedorId, items }]) => {
        const itemsPedidos = items.map((item) => new ItemPedido(item));

        const nuevoPedido = new Pedido(
          null,
          comprador.id,
          vendedorId,
          itemsPedidos,
          pedidoDto.moneda,
          pedidoDto.direccionDeEntrega,
          undefined // estadoPedido por defecto: PENDIENTE
        );

        return this.pedidoRepository.crear(nuevoPedido).then((pedidoCreado) => {
          const actualizarStockPromise = Promise.all(
            pedidoCreado.itemsPedidos.map((item) =>
              this.productoService.buscarPorId(item.productoId).then((producto) => {
                producto.stock -= item.cantidad;
                return this.productoService.actualizar(producto.id, producto.toJSON());
              })
            )
          );

          return actualizarStockPromise.then(() => pedidoCreado);
        });
      });
  }

  cancelar(pedidoId, pedidoDto) {
    const { usuarioId, motivo } = pedidoDto;
    return this.usuarioService
      .buscarUsuarioPorId(usuarioId)
      .then((usuario) =>
        this.pedidoRepository.cancelarPedido(pedidoId, usuario, motivo).then((pedidoCancelado) => pedidoCancelado)
      );
  }

  enviar(pedidoId, usuarioId) {
    return this.usuarioService
      .buscarUsuarioPorId(usuarioId)
      .then((usuario) =>
        this.pedidoRepository.enviarPedido(pedidoId, usuario).then((pedidoEnviado) => pedidoEnviado)
      );
  }

  aceptar(pedidoId, usuarioId) {
    return this.usuarioService
      .buscarUsuarioPorId(usuarioId)
      .then((usuario) =>
        this.pedidoRepository.aceptarPedido(pedidoId, usuario).then((pedidoEnviado) => pedidoEnviado)
      );
  }

  confirmarRecepcion(pedidoId, usuarioId) {
    return this.usuarioService
      .buscarUsuarioPorId(usuarioId)
      .then((usuario) =>
        this.pedidoRepository.buscarPedido(pedidoId).then((pedidoEntity) => {
          pedidoEntity.marcarComoEntregado(usuario);
          return this.pedidoRepository.actualizar(pedidoEntity);
        })
      );
  }

  consultar(id) {
    return this.pedidoRepository.buscarPedido(id);
  }

  buscarTodos(filtros = {}) {
    const {
      usuarioId,
      estado,
      pagina = 1,
      limite = 10,
      sortBy = "fechaCreacion",
      sortOrder = "desc",
    } = filtros;

    const filtroDb = {};
    let usuarioPromise = Promise.resolve();

    const parsedPagina = Number(pagina) || 1;
    const parsedLimite = Number(limite) || 10;
    const offset = (parsedPagina - 1) * parsedLimite;

    if (usuarioId) {
      usuarioPromise = this.usuarioService.buscarUsuarioPorId(usuarioId).then(() => {
        filtroDb["comprador.id"] = usuarioId;
      });
    }

    return usuarioPromise.then(() => {
      if (estado) {
        filtroDb.estadoPedido = estado;
      }

      const opcionesRepo = {
        limite: parsedLimite,
        offset,
        sortBy,
        sortOrder,
      };

      return this.pedidoRepository.buscarTodos(filtroDb, opcionesRepo).then(({ pedidos, total }) => ({
        pedidos,
        paginacion: {
          total,
          pagina: parsedPagina,
          limite: parsedLimite,
          offset,
          totalPaginas: Math.ceil(total / parsedLimite),
        },
      }));
    });
  }
}