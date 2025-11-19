import {
  crearPedidoSchema,
  cancelarPedidoSchema,
  enviarPedidoSchema,
  aceptarPedidoSchema,
  idSchema,
} from "../utils/requestSetter.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class PedidoController {
  constructor(pedidoService) {
    this.pedidoService = pedidoService;
  }

  crear(req, res, next) {
    console.log("🧾 Pedido recibido:", req.body);
    const resultBody = crearPedidoSchema.safeParse(req.body);
    if (resultBody.error) {
      console.error(
        "❌ Error de validación detallado:",
        resultBody.error.format(),
      );
      throw new ErrorDeValidacion("body", resultBody.error.errors);
    }
    console.log("Intentando crear el pedido...");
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

  aceptar(req, res, next) {
    const resultParams = idSchema.safeParse(req.params);
    if (resultParams.error)
      throw new ErrorDeValidacion("params", resultParams.error.errors);

    const resultBody = aceptarPedidoSchema.safeParse(req.body);
    if (resultBody.error)
      throw new ErrorDeValidacion("body", resultBody.error.errors);

    this.pedidoService
      .aceptar(resultParams.data.id, resultBody.data.usuarioId)
      .then((pedidoAceptado) => {
        res.status(200).json({
          message: "Pedido aceptado exitosamente.",
          pedidoId: pedidoAceptado.id,
          nuevoEstado: pedidoAceptado.estadoPedido,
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

  confirmar(req, res, next) {
    const resultParams = idSchema.safeParse(req.params);
    if (resultParams.error)
      throw new ErrorDeValidacion("params", resultParams.error.errors);

    const resultBody = enviarPedidoSchema.safeParse(req.body); // reutilizamos schema con usuarioId
    if (resultBody.error)
      throw new ErrorDeValidacion("body", resultBody.error.errors);

    this.pedidoService
      .confirmarRecepcion(resultParams.data.id, resultBody.data.usuarioId)
      .then((pedidoConfirmado) => {
        res.status(200).json({
          message: "Pedido confirmado como entregado.",
          pedidoId: pedidoConfirmado.id,
          nuevoEstado: pedidoConfirmado.estadoPedido,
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
    // 1. Pasa todos los query params (filtros, paginación, sorting) al servicio
    this.pedidoService
      .buscarTodos(req.query)
      .then((resultado) => {
        // 2. El servicio ahora devuelve el objeto de respuesta completo
        res.status(200).json(resultado);
      })
      .catch(next);
  }
}
