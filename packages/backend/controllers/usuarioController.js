import { idSchema, crearUsuarioSchema } from "../utils/requestSetter.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";
import { loginUsuarioSchema } from "../utils/requestSetter.js";

export class UsuarioController {
  constructor(usuarioService) {
    this.usuarioService = usuarioService;
  }

  login(req, res, next) {
    console.log(req.body)

    const result = loginUsuarioSchema.safeParse(req.body);

    if (!result.success) {
      throw new ErrorDeValidacion("body", result.error.errors);
    }


    const { email, password } = req.body;

    this.usuarioService
      .login(email, password)
      .then((usuario) => {
        res.status(200).json({
          message: "Login exitoso",
          usuario,
        });
      })
      .catch(next);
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
    // 1. Pasa todos los query params (filtros, paginación, sorting) al servicio
    this.usuarioService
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

    this.usuarioService
      .listarNotificacionesDeUsuario(resultParams.data.id, req.query)
      .then((resultado) => {
        res.status(200).json(resultado);
      })
      .catch(next);
  }
}
