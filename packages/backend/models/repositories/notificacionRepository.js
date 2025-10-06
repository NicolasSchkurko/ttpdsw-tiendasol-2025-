export class NotificacionRepository {
  constructor() {
    this.notificaciones = [];
    this.nextId = 1;
  }

  crear(notificacion) {
    notificacion.id = this.nextId++;
    this.notificaciones.push(notificacion);
    return notificacion;
  }

  listarPorUsuario(idUsuario) {
    return this.notificaciones.filter((n) => n.usuarioDestino.id === idUsuario);
  }

  marcarComoLeida(id) {
    const notificacion = this.notificaciones.find((n) => n.id == id);
    if (notificacion) {
      notificacion.leida = true;
      notificacion.fechaLeida = new Date();
    }
    return notificacion;
  }
}
