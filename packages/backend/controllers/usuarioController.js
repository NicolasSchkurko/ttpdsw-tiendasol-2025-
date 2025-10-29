import { idSchema, crearUsuarioSchema } from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class UsuarioController {
  constructor(usuarioService) {
    this.usuarioService = usuarioService;
  }

  crear(req, res, next) {
    const result = crearUsuarioSchema.safeParse(req.body);
    if (result.error) {
      throw new ErrorDeValidacion("body", result.error.errors);
    }

    this.usuarioService
      .crear(result.data)
      .then((usuarioCreado) => {
        res.status(201).json({
          message: "Usuario creado correctamente.",
          usuarioId: usuarioCreado.id,
        });
      })
      .catch(next);
  }

  buscarTodos(req, res, next) {
  const { limit = 10, offset = 0 } = req.query;
  this.usuarioService
    .buscarTodos({ limit: Number(limit), offset: Number(offset) })
    .then(({ items, total }) => {
      res.status(200).json({
        total,
        limit: Number(limit),
        offset: Number(offset),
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

    this.usuarioService
      .buscarUsuarioPorId(resultParams.data.id)
      .then((usuario) => {
        res.status(200).json(usuario);
      })
      .catch(next);
  }

  listarNotificaciones(req, res, next) {
  const resultParams = idSchema.safeParse(req.params);
  if (resultParams.error) {
    throw new ErrorDeValidacion("params", resultParams.error.errors);
  }

  const { limit = 10, offset = 0, ...filtros } = req.query;

  this.usuarioService
    .listarNotificacionesDeUsuario(resultParams.data.id, { ...filtros, limit: Number(limit), offset: Number(offset) })
    .then(({ items, total }) => {
      res.status(200).json({
        total,
        limit: Number(limit),
        offset: Number(offset),
        items
      });
    })
    .catch(next);
}
}
