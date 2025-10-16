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
    if (resultBody.error) {
      throw new ErrorDeValidacion("body", resultBody.error.errors);
    }

    this.pedidoService
      .crear(resultBody.data)
      .then((nuevoPedido) => {
        res.status(201).json({
          message: "Pedido creado exitosamente.",
          pedidoId: nuevoPedido.id,
        });
      })
      .catch(next);
  }

  cancelar(req, res, next) {
    const resultParams = idSchema.safeParse(req.params);
    if (resultParams.error)
      throw new ErrorDeValidacion("params", resultParams.error.errors);

    const resultBody = cancelarPedidoSchema.safeParse(req.body);
    if (resultBody.error)
      throw new ErrorDeValidacion("body", resultBody.error.errors);

    this.pedidoService
      .cancelar(resultParams.data.id, resultBody.data)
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
    const resultParams = idSchema.safeParse(req.params);

    if (resultParams.error)
      throw new ErrorDeValidacion("params", resultParams.error.errors);

    const resultBody = enviarPedidoSchema.safeParse(req.body);
    
    if (resultBody.error)
      throw new ErrorDeValidacion("body", resultBody.error.errors);

    this.pedidoService
      .enviar(resultParams.data.id, resultBody.data.usuarioId)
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
    const resultParams = idSchema.safeParse(req.params);
    if (resultParams.error)
      throw new ErrorDeValidacion("params", resultParams.error.errors);

    this.pedidoService
      .consultar(resultParams.data.id)
      .then((pedido) => {
        res.status(200).json(pedido);
      })
      .catch(next);
  }

  buscarTodos(req, res, next) {
    this.pedidoService
      .buscarTodos(req.query)
      .then((pedidos) => {
        res.status(200).json(pedidos);
      })
      .catch(next);
  }
}
