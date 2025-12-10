import { idSchema, crearProductoSchema } from "../utils/requestSetter.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class ProductoController {
      eliminar(req, res, next) {
        const { id } = req.params;
        this.productoService.eliminar(id)
          .then(() => {
            res.status(200).json({ message: "Producto eliminado correctamente." });
          })
          .catch(next);
      }
    actualizar(req, res, next) {
      const { id } = req.params;
      const { precioUnitario, stock } = req.body;
      this.productoService.actualizar(id, { precioUnitario, stock })
        .then((productoActualizado) => {
          res.status(200).json({
            message: "Producto actualizado correctamente.",
            producto: productoActualizado,
          });
        })
        .catch(next);
    }
  constructor(productoService) {
    this.productoService = productoService;
  }

  obtenerCategorias(req, res, next) {
    this.productoService
      .obtenerCategorias()
      .then((categorias) => {
        res.status(200).json(categorias);
      })
      .catch(next);
  }

  obtenerRangoPrecios(req, res, next) {
    this.productoService
      .obtenerRangoPrecios()
      .then((rango) => {
        res.status(200).json(rango);
      })
      .catch(next);
  }

  crear(req, res, next) {
    const result = crearProductoSchema.safeParse(req.body);
    console.log(result);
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
    // 1. Pasa todos los query params (filtros, paginación, sorting) al servicio
    this.productoService
      .buscarTodos(req.query)
      .then((resultado) => {
        // 2. El servicio ahora devuelve el objeto de respuesta completo
        res.status(200).json(resultado);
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
