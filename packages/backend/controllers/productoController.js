import { idSchema, crearProductoSchema } from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class ProductoController {
  constructor(productoService) {
    this.productoService = productoService;
  }

  crear(req, res, next) {
    const result = crearProductoSchema.safeParse(req.body);
    if (result.error) {
      throw new ErrorDeValidacion("body", result.error.errors);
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
  const { pagina = 1, limite = 10, ...filtros } = req.query;
  this.productoService
    .buscarTodos({ ...filtros, pagina, limite })
    .then(({ items, total }) => {
      res.status(200).json({
        total,
        limit: Number(limite),
        offset: (Number(pagina) - 1) * Number(limite),
        items
      });
    })
    .catch(next);
}
  buscarPorId(req, res, next) {
    const resultParams = idSchema.safeParse(req.params);
    if (resultParams.error) {
      throw new ErrorDeValidacion("params", resultParams.error.errors);
    }

    this.productoService
      .buscarPorId(resultParams.data.id)
      .then((producto) => {
        res.status(200).json(producto);
      })
      .catch(next);
  }
}
