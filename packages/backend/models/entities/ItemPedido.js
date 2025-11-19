class ItemPedido {
  /**
   * @param {Object} params
   * @param {number} params.productoId
   * @param {number} params.cantidad
   * @param {number} params.precioUnitario
   */
  constructor({ productoId, cantidad, precioUnitario }) {
    this.productoId = productoId;
    this.cantidad = cantidad;
    this.precioUnitario = precioUnitario;
    this.precioTotal = cantidad * precioUnitario; //se calcula nuevamente el total por seguridad
  }

  toJSON() {
    return {
      productoId: this.productoId,
      cantidad: this.cantidad,
      precioUnitario: this.precioUnitario,
      precioTotal: this.precioTotal,
    };
  }
}

export { ItemPedido };
