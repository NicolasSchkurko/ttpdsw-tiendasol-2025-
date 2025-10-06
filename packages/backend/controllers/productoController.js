import { idSchema, crearProductoSchema } from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class ProductoController {
  constructor(productoService) {
    this.productoService = productoService;
  }

  crear(req, res, next) {
    const result = crearProductoSchema.safeParse(req.body);
    if (result.error) {
      return next(new ErrorDeValidacion("body", result.error.errors));
    }

    this.productoService
      .crear(result.data)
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
    const result = idSchema.safeParse(req.params.id);
    if (result.error) {
      return next(new ErrorDeValidacion("params", result.error.errors));
    }

    this.productoService
      .buscarProducto(result.data)
      .then((producto) => {
        res.status(200).json(producto);
      })
      .catch(next);
  }
}

