import { idSchema, crearUsuarioSchema } from "../utils/requestSetter.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";
import { loginUsuarioSchema } from "../utils/requestSetter.js";

export class UsuarioController {
  constructor(usuarioService) {
    this.usuarioService = usuarioService;
  }

  login(req, res, next) {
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
    this.usuarioService
      .buscarTodos(req.query)
      .then((resultado) => {
        res.status(200).json(resultado);
      })
      .catch(next);
  }

  buscarPorId(req, res, next) {
    const resultParams = idSchema.safeParse(req.params);
    if (resultParams.error) {
      throw new ErrorDeValidacion("params", resultParams.error.errors);
    }

    // --- CORRECCIÓN CRÍTICA ---
    // Convertimos el ID a Number para que coincida con los datos migrados en Mongo
    const idNumerico = Number(resultParams.data.id);

    this.usuarioService
      .buscarUsuarioPorId(idNumerico)
      .then((usuario) => {
        if (!usuario) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }
        res.status(200).json(usuario);
      })
      .catch(next);
  }

  listarNotificaciones(req, res, next) {
    const resultParams = idSchema.safeParse(req.params);
    if (resultParams.error) {
      throw new ErrorDeValidacion("params", resultParams.error.errors);
    }
    
    // También aquí por si acaso usas notificaciones
    const idNumerico = Number(resultParams.data.id);

    this.usuarioService
      .listarNotificacionesDeUsuario(idNumerico, req.query)
      .then((resultado) => {
        res.status(200).json(resultado);
      })
      .catch(next);
  }
}