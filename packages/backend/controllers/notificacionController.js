export class NotificacionController {
  constructor(notificacionService) {
    this.notificacionService = notificacionService;
  }

  marcarComoLeida(req, res) {
    const { id } = req.params;
    const notificacion = this.notificacionService.marcarComoLeida(id);
    res.json(notificacion);
  }
}