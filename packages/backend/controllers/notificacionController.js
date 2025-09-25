export class NotificacionController {
  constructor(notificacionService) {
    this.notificacionService = notificacionService;
  }

  listarPorUsuario(req, res) {      //TODO para que sea mas restfull /usuarios/:id/notificaciones
    const { idUsuario } = req.params;
    const notificaciones = this.notificacionService.listarPorUsuario(idUsuario);
    res.json(notificaciones);
  }
  
  marcarComoLeida(req, res) {
    const { id } = req.params;
    const notificacion = this.notificacionService.marcarComoLeida(id);
    res.json(notificacion);
  }
}