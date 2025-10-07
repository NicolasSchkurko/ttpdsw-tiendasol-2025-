import {
  idSchema,
  crearUsuarioSchema,
} from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class UsuarioController {
  constructor(usuarioService) {
    this.usuarioService = usuarioService;
  }

  crear(req, res, next) {
    const result = crearUsuarioSchema.safeParse(req.body);
    if (result.error) {
      return next(new ErrorDeValidacion("body", result.error.errors));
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
    console.log("Body recibido:", req.body);

    this.usuarioService
      .buscarTodos()
      .then((usuarios) => {
        res.status(200).json(usuarios);
      })
      .catch(next);
  }

  buscarPorId(req, res, next) {
    const result = idSchema.safeParse(req.params.id);
    if (result.error) {
      return next(new ErrorDeValidacion("params", result.error.errors));
    }

    this.usuarioService
      .buscarUsuario(result.data)
      .then((usuario) => {
        res.status(200).json(usuario);
      })
      .catch(next);
  }

  buscarPedidosPorUsuario(req, res, next) {
    const result = idSchema.safeParse(req.params.id);
    if (result.error) {
      return next(new ErrorDeValidacion("params", result.error.errors));
    }

    this.usuarioService
      .buscarPedidosPorUsuario(result.data)
      .then((pedidos) => {
        res.status(200).json(pedidos);
      })
      .catch(next);
  }
}

