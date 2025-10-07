class Notificacion {
  /**
   * @param {String} id
   * @param {Usuario} usuarioDestino
   * @param {String} mensaje
   * @param {Date} fechaAlta
   * @param {boolean} leida
   * @param {Date} fechaLeida
   **/
  id;
  usuarioDestino;
  mensaje;
  fechaAlta;
  leida;
  fechaLeida;

  constructor(id, usuarioDestino, mensaje) {
    this.id = id;
    this.usuarioDestino = usuarioDestino;
    this.mensaje = mensaje;
    this.fechaAlta = new Date();
    this.leida = false;
    this.fechaLeida = null;
  }

  marcarComoLeida() {
    this.leida = true;
    this.fechaLeida = new Date();
  }

  toJSON() {
    return {
      id: this.id,
      usuarioDestino: this.usuarioDestino?.toJSON?.(),
      mensaje: this.mensaje,
      fechaAlta: this.fechaAlta,
      leida: this.leida,
      fechaLeida: this.fechaLeida ? this.fechaLeida.toISOString() : null,
    };
  }
}

export { Notificacion };
