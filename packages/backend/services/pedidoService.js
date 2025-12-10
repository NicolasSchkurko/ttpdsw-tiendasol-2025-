import { Pedido } from "../models/entities/Pedido.js";
import { ItemPedido } from "../models/entities/ItemPedido.js";
import { notificacionTemplates } from "../utils/notificacionTemplates.js";
import { Notificacion } from "../models/entities/Notificacion.js";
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

  crear(pedidoDto) {

    const compradorPromise = this.usuarioService.buscarUsuarioPorId(
      pedidoDto.compradorId,
    );
    const itemsPreparadosPromise = this.productoService.validarYPrepararItems(
      pedidoDto.items,
    );

    return Promise.all([compradorPromise, itemsPreparadosPromise]).then(
      async ([comprador, { vendedorId, items }]) => {
        const itemsPedidos = items.map((item) => new ItemPedido(item));
        const vendedor =
          await this.usuarioService.buscarUsuarioPorId(vendedorId);

        console.log(vendedor.id, comprador.id);

        if (String(vendedor.id) === String(comprador.id)) {
          throw new ErrorDeValidacion(
            "body",
          )
        }
        const nuevoPedido = new Pedido(
          null,
          comprador.id,
          vendedor.id,
          itemsPedidos,
          pedidoDto.moneda,
          pedidoDto.direccionDeEntrega,
          undefined,
        );

        return this.pedidoRepository
          .crear(nuevoPedido)
          .then(async (pedidoCreado) => {
            await Promise.all(
              pedidoCreado.itemsPedidos.map((item) =>
                this.productoService
                  .buscarPorId(item.productoId)
                  .then((producto) => {
                    producto.stock -= item.cantidad;
                    return this.productoService.actualizar(
                      producto.id,
                      producto.toJSON(),
                    );
                  }),
              ),
            );

            const productos = await Promise.all(
              itemsPedidos.map((item) =>
                this.productoService.buscarPorId(item.productoId),
              ),
            );
            const nombres = productos.map((p) => p.titulo);

            await this.notificacionService.notificarPedidoCreado({
              vendedorId: vendedor.id,
              compradorId: comprador.id,
              items: nombres,
              total: pedidoCreado.total,
              direccion: pedidoCreado.direccionDeEntrega,
            });

            return pedidoCreado;
          });
      },
    );
  }

  cancelar(pedidoId, pedidoDto) {
    const { usuarioId, motivo } = pedidoDto;
    return this.usuarioService.buscarUsuarioPorId(usuarioId).then((usuario) =>
      this.pedidoRepository
        .cancelarPedido(pedidoId, usuario, motivo)
        .then((pedidoCancelado) => {
          const esVendedor = usuario.id === pedidoCancelado.vendedorId;
          const destinatarioId = esVendedor
            ? pedidoCancelado.compradorId
            : pedidoCancelado.vendedorId;

          const mensaje = esVendedor
            ? notificacionTemplates.pedidoCanceladoPorVendedor(pedidoId)
            : notificacionTemplates.pedidoCanceladoPorComprador(
                pedidoCancelado.compradorId,
                pedidoId,
              );

          const notificacion = new Notificacion(null, destinatarioId, mensaje);
          return this.notificacionService.notificacionRepository
            .crear(notificacion)
            .then(() => pedidoCancelado);
        }),
    );
  }

  aceptar(pedidoId, usuarioId) {
    return this.usuarioService
      .buscarUsuarioPorId(usuarioId)
      .then((usuario) =>
        this.pedidoRepository
          .aceptarPedido(pedidoId, usuario)
          .then((pedidoAceptado) =>
            this.notificacionService
              .notificarPedidoPreparado(
                pedidoAceptado.id,
                pedidoAceptado.compradorId,
              )
              .then(() => pedidoAceptado),
          ),
      );
  }

  enviar(pedidoId, usuarioId) {
    return this.usuarioService
      .buscarUsuarioPorId(usuarioId)
      .then((usuario) =>
        this.pedidoRepository
          .enviarPedido(pedidoId, usuario)
          .then((pedidoEnviado) =>
            this.notificacionService
              .notificarPedidoEnviado(
                pedidoEnviado.id,
                pedidoEnviado.compradorId,
              )
              .then(() => pedidoEnviado),
          ),
      );
  }

  confirmarRecepcion(pedidoId, usuarioId) {
    return this.usuarioService.buscarUsuarioPorId(usuarioId).then((usuario) =>
      this.pedidoRepository.buscarPedido(pedidoId).then((pedidoEntity) => {
        pedidoEntity.marcarComoEntregado(usuario);
        return this.pedidoRepository
          .actualizar(pedidoEntity)
          .then(() =>
            this.notificacionService
              .notificarRecepcionConfirmada(
                pedidoEntity.id,
                pedidoEntity.vendedorId,
              )
              .then(() => pedidoEntity),
          );
      }),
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

      const opcionesRepo = {
        limite: parsedLimite,
        offset,
        sortBy,
        sortOrder,
      };

      return this.pedidoRepository
        .buscarTodos(filtroDb, opcionesRepo)
        .then(({ pedidos, total }) => ({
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
