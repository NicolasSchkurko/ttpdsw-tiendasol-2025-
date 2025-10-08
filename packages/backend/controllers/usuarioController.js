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

  buscarTodos(_, res, next) {
    this.usuarioService
      .buscarTodos()
      .then((usuarios) => {
        res.status(200).json(usuarios);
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

    const filtros = req.query; // Ej: /usuarios/1/notificaciones?estado=no-leida

    this.usuarioService
      .listarNotificacionesDeUsuario(resultParams.data.id, filtros)
      .then((notificaciones) => {
        res.status(200).json(notificaciones);
      })
      .catch(next);
  }
}
