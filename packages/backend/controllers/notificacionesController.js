import { idSchema } from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class NotificacionController {
  constructor(notificacionService) {
    this.notificacionService = notificacionService;
  }

  /**
   * Maneja la solicitud para marcar una notificación como leída.
   * Se espera una petición PATCH a /notificaciones/:id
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
}
