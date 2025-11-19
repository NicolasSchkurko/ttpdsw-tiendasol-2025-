import { idSchema } from "../utils/requestSetter.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class NotificacionController {
  constructor(notificacionService) {
    this.notificacionService = notificacionService;
  }

  /**
   * Maneja la solicitud para marcar una notificación como leída.
   */
  marcarComoLeida(req, res, next) {
    const resultParams = idSchema.safeParse(req.params);
    if (resultParams.error) {
      throw new ErrorDeValidacion("params", resultParams.error.errors);
    }

    this.notificacionService
      .marcarComoLeida(resultParams.data.id)
      .then((notificacion) => {
        res.status(200).json({
          message: "Notificación marcada como leída.",
          notificacion,
        });
      })
      .catch(next);
  }

  listarNoLeidas(req, res, next) {
    const { usuarioId } = req.query;
    if (!usuarioId) {
      return res.status(400).json({ message: "Falta el usuarioId" });
    }

    this.notificacionService
      .listarPorUsuario(usuarioId, { estado: "no-leida" })
      .then((resultado) => res.status(200).json(resultado))
      .catch(next);
  }

  listarLeidas(req, res, next) {
    const { usuarioId } = req.query;
    if (!usuarioId) {
      return res.status(400).json({ message: "Falta el usuarioId" });
    }

    this.notificacionService
      .listarPorUsuario(usuarioId, { estado: "leida" })
      .then((resultado) => res.status(200).json(resultado))
      .catch(next);
  }
}
