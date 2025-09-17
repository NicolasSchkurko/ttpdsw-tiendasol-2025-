class CambioEstadoPedido {
  /**
   * @param {Date} fecha
   * @param {estadoPedido} estado
   * @param {Pedido} pedido
   * @param {Usuario} usuario
   * @param {String} motivo
   */

  #fecha;
  #estado;
  #pedido;
  #usuario;
  #motivo;

  constructor(fecha, estado, pedido, usuario, motivo) {
    this.#fecha = fecha;
    this.#estado = estado;
    this.#pedido = pedido;
    this.#usuario = usuario;
    this.#motivo = motivo;
  }

  toJSON() {
  return {
    fecha: this.#fecha.toISOString?.() ?? this.#fecha,
    estado: this.#estado,
    pedidoId: this.#pedido?.id ?? null,
    usuario: {
      id: this.#usuario.id,
      nombre: this.#usuario.nombre,
      email: this.#usuario.email,
      tipo: this.#usuario.tipo
    },
    motivo: this.#motivo
  };
}

}

export { CambioEstadoPedido };
