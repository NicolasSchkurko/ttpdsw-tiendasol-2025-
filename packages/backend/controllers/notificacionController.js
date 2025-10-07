export class NotificacionController {
  constructor(notificacionService) {
    this.notificacionService = notificacionService;
  }

  listarPorUsuario(req, res, next) {
    this.notificacionService
      .listarPorUsuario(req)
      .then((notificaciones) => {
        res.status(200).json(notificaciones);
      })
      .catch(next);
  }

  marcarComoLeida(req, res, next) {
    this.notificacionService
      .marcarComoLeida(req)
      .then((notificacion) => {
        res.status(200).json(notificacion);
      })
      .catch(next);
  }
}

