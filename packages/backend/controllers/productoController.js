export class ProductoController {
  constructor(productoService) {
    this.productoService = productoService;
  }

  crear(req, res, next) {
    this.productoService
      .crear(req)
      .then((productoCreado) => {
        res.status(201).json({
          message: "Producto creado correctamente.",
          productoId: productoCreado.id,
        });
      })
      .catch(next);
  }

  buscarTodos(req, res, next) {
    this.productoService
      .buscarTodos(req)
      .then((productos) => {
        res.status(200).json(productos);
      })
      .catch(next);
  }

  buscarPorId(req, res, next) {
    this.productoService
      .buscarPorId(req)
      .then((producto) => {
        res.status(200).json(producto);
      })
      .catch(next);
  }
}

