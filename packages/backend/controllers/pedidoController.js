class PedidoController {
  constructor(pedidoService) {
    this.pedidoService = pedidoService;
  }

  crear(req, res, next) {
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

export { PedidoController };

