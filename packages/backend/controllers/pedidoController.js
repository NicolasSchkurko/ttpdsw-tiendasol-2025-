import {
  crearPedidoSchema,
  cancelarPedidoSchema,
  enviarPedidoSchema,
  idSchema,
} from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class PedidoController {
  constructor(pedidoService) {
    this.pedidoService = pedidoService;
  }

  crear(req, res, next) {
    const resultBody = crearPedidoSchema.safeParse(req.body);
    if (resultBody.error) return next(new ErrorDeValidacion("body", resultBody.error.errors));

    this.pedidoService
      .crear(req.body)
      .then((nuevoPedido) => {
        res.status(201).json({
          message: "Pedido creado exitosamente.",
          pedidoId: nuevoPedido.id,
        });
      })
      .catch(next);
  }

  cancelar(req, res, next) {
    const resultId = idSchema.safeParse(req.params.id);
    if (resultId.error) return next(new ErrorDeValidacion("params", resultId.error.errors));

    const resultBody = cancelarPedidoSchema.safeParse(req.body);
    if (resultBody.error) return next(new ErrorDeValidacion("body", resultBody.error.errors));

    const dto = { pedidoId: resultId.data, ...resultBody.data };

    this.pedidoService
      .cancelar(req.params.id, req.body)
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
    if (resultId.error) return next(new ErrorDeValidacion("params", resultId.error.errors));

    const resultBody = enviarPedidoSchema.safeParse(req.body);
    if (resultBody.error) return next(new ErrorDeValidacion("body", resultBody.error.errors));

    const dto = { pedidoId: resultId.data, ...resultBody.data };

    this.pedidoService
      .enviar(req.params.id, req.body)
      .then((pedidoEnviado) => {
        res.status(200).json({
          message: "Pedido enviado exitosamente.",
          pedidoId: pedidoEnviado.id,
          nuevoEstado: pedidoEnviado.estadoPedido,
        });
      })
      .catch(next);
  }

  consultar(req, res, next) {
    const resultId = idSchema.safeParse(req.params.id);
    if (resultId.error) return next(new ErrorDeValidacion("params", resultId.error.errors));

    this.pedidoService
      .consultar(req.params.id)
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
