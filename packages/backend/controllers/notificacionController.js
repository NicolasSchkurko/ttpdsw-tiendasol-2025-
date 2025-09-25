export class NotificacionController {
  constructor(notificacionService) {
    this.notificacionService = notificacionService;
  }

  listarPorUsuario(req, res, next) {
    this.notificacionService
      .listarPorUsuario(req.params.idUsuario)
      .then((notificaciones) => {
        res.json(notificaciones);
      })
      .catch(next);
  }

  marcarComoLeida(req, res, next) {
    this.notificacionService
      .marcarComoLeida(req.params.id)
      .then((notificacion) => {
        res.json(notificacion);
      })
      .catch(next);
  }
}

