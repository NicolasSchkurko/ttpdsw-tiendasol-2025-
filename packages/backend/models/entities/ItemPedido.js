class ItemPedido {
  /**
   * @param {Object} params
   * @param {Number} params.productoId - ID lógico del producto
   * @param {Number} params.cantidad - Cantidad solicitada
   * @param {Number} params.precioUnitario - Precio unitario del producto
   */
  constructor({ productoId, cantidad, precioUnitario }) {
    if (!productoId) {
      throw new Error("El producto es inválido o no tiene ID.");
    }
    if (typeof cantidad !== "number" || cantidad <= 0) {
      throw new Error("La cantidad debe ser un número positivo.");
    }
    if (typeof precioUnitario !== "number" || precioUnitario <= 0) {
      throw new Error("El precio unitario debe ser un número positivo.");
    }

    this.productoId = productoId;
    this.cantidad = cantidad;
    this.precioUnitario = precioUnitario;
    this.precioTotal = this.cantidad * this.precioUnitario;
  }

  /**
   * Calcula el subtotal del item
   * @returns {Number}
   */
  calcularSubtotal() {
    return this.precioTotal;
  }

  /**
   * Devuelve el objeto serializable para guardar en MongoDB
   */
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