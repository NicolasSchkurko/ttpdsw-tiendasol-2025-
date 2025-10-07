class ItemPedido {
  /**
   * @param {String} producto
   * @param {Number} cantidad
   * @param {import("mongoose").ObjectId} vendedorId
   * @param {Double} precioUnitario
   */

  constructor(producto, cantidad, vendedorId, precioUnitario) {
    this.producto = producto
    this.cantidad = cantidad
    this.vendedorId = vendedorId
    this.precioUnitario = precioUnitario

    console.log("ItemPedido creado:", this);

    /* Esta validacion deberiamos solicitarla directamente al producto
    if (!this.haySuficienteStock()) {
      throw new Error(`No hay suficiente stock del producto`)
    }*/
  }

  subtotal() {
    return this.cantidad * this.precioUnitario
  }

  get precioTotal() {
    return this.subtotal()
  }

  toJSON() {
    return {
      producto: this.producto?.toJSON?.() ?? this.producto,
      cantidad: this.cantidad,
      precioUnitario: this.precioUnitario,
      precioTotal: this.precioTotal
    }
  }
}

export { ItemPedido }
