class Notificacion {
  /**
   * @param {String} id
   * @param {Number} usuarioDestinoId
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

  constructor(id, usuarioDestinoId, mensaje) {
    this.id = id;
    this.usuarioDestino = usuarioDestinoId; // ✅ solo el ID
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
      usuarioDestino: this.usuarioDestino,
      mensaje: this.mensaje,
      fechaAlta: this.fechaAlta,
      leida: this.leida,
      fechaLeida: this.fechaLeida ? this.fechaLeida.toISOString() : null,
    };
  }
}

export { Notificacion };
