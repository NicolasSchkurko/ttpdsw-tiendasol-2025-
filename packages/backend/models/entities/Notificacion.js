class Notificacion {
  /**
   * @param {String} id
   * @param {Usuario} usuarioDestino
   * @param {String} mensaje
   * @param {Date} fechaAlta
   * @param {boolean} leida 
   * @param {Date} fechaLeida
   **/
  id
  usuarioDestino
  mensaje
  fechaAlta
  leida
  fechaLeida

  constructor(id, usuarioDestino, mensaje, fechaAlta = new Date()) {
    this.id = id
    this.usuarioDestino = usuarioDestino
    this.mensaje = mensaje
    this.fechaAlta = fechaAlta
    this.leida = false
    this.fechaLeida = null
  }

  marcarComoLeida() {
    this.leida = true
  }

  toJSON(){
    return {
      id: this.id,
      usuarioDestino: this.usuarioDestino?.toJSON?.(),
      mensaje: this.mensaje,
      fechaAlta: this.fechaAlta,
      leida: this.leida,
      fechaLeida: this.fechaLeida ? this.fechaLeida.toISOString() : null
    }
  }
}

export { Notificacion }
