import {
  crearPedidoSchema,
  cancelarPedidoSchema,
  enviarPedidoSchema,
  idSchema,
} from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

class PedidoController {
  constructor(pedidoService) {
    this.pedidoService = pedidoService;
  }

  crear(req, res, next) {
    const resultBody = crearPedidoSchema.safeParse(req.body);
    if (resultBody.error) {
      return next(new ErrorDeValidacion("body"));
    }

    

    this.pedidoService
      .crear(resultBody.data)
      .then((nuevoPedido) => {
        res.status(201).json({
          message: "Pedido creado exitosamente.",
          pedidoId: nuevoPedido.id,
        });
      })
      .catch(next); // Abreviatura de .catch(error => next(error))
  }

  cancelar(req, res, next) {
    const resultId = idSchema.safeParse(req.params.id);
    if (resultId.error) return next(new ErrorDeValidacion("params"));

    const resultBody = cancelarPedidoSchema.safeParse(req.body);
    if (resultBody.error) return next(new ErrorDeValidacion("body"));

    const dto = { pedidoId: resultId.data, ...resultBody.data };

    this.pedidoService
      .cancelar(dto)
      .then((pedidoCancelado) => {
        res.status(200).json({
          message: "Pedido cancelado exitosamente.",
          pedidoId: pedidoCancelado.id,
          nuevoEstado: pedidoCancelado.estadoPedido,
        });
      })
      .catch(next);
  }

  enviar(req, res, next) {
    const resultId = idSchema.safeParse(req.params.id);
    if (resultId.error) return next(new ErrorDeValidacion("params"));

    const resultBody = enviarPedidoSchema.safeParse(req.body);
    if (resultBody.error) return next(new ErrorDeValidacion("body"));

    const dto = { pedidoId: resultId.data, ...resultBody.data };

    this.pedidoService
      .enviar(dto)
      .then((pedidoEnviado) => {
        res.status(200).json({
          message: "Pedido enviado exitosamente.",
          pedidoId: pedidoEnviado.id,
          nuevoEstado: pedidoEnviado.estadoPedido,
        });
      })
      .catch(next);
  }

  buscarPorUsuarioId(req, res, next) {
    const resultId = idSchema.safeParse(req.params.usuarioId);
    if (resultId.error) return next(new ErrorDeValidacion("params"));

    this.pedidoService
      .buscarListaPorUsuario(resultId.data)
      .then((listaPedidos) => {
        res.status(200).json(listaPedidos);
      })
      .catch(next);
  }

  consultar(req, res, next) {
    const resultId = idSchema.safeParse(req.params.id);
    if (resultId.error) return next(new ErrorDeValidacion("params"));

    this.pedidoService
      .consultar(resultId.data)
      .then((pedido) => {
        res.status(200).json(pedido);
      })
      .catch(next);
  }

  buscarTodos(_, res, next) {
    this.pedidoService
      .buscarTodos()
      .then((pedidos) => {
        res.status(200).json(pedidos);
      })
      .catch(next);
  }
}

export { PedidoController };
