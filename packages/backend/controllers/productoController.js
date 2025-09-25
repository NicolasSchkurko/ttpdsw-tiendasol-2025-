export class ProductoController {
  constructor(productoService) {
    this.productoService = productoService;
  }

  crear(req, res, next) {
    this.productoService
      .crear(req.body)
      .then((producto) => {
        res.status(201).json(producto);
      })
      .catch(next);
  }

  buscarPorId(req, res, next) {
    this.productoService
      .buscarPorId(req.params.id)
      .then((producto) => {
        res.json(producto);
      })
      .catch(next);
  }

  buscarTodos(_, res, next) {
    this.productoService
      .buscarTodos()
      .then((productos) => {
        res.json(productos);
      })
      .catch(next);
  }
}

