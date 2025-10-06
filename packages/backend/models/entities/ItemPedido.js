class ItemPedido {
  /**
   * @param {Producto} producto
   * @param {Number} cantidad
   * @param {Double} precioUnitario
   */

  constructor(producto, cantidad) {
    this.producto = producto;
    this.cantidad = cantidad;
    this.precioUnitario = this.producto.precioUnitario;

    if (!this.haySuficienteStock()) {
      throw new Error(`No hay suficiente stock del producto`);
    }
  }

  subtotal() {
    return this.cantidad * this.precioUnitario;
  }

  haySuficienteStock() {
    return this.producto.tieneStock(this.cantidad);
  }

  get precioTotal() {
    return this.subtotal();
  }

  toJSON() {
    return {
      producto: this.producto?.toJSON?.() ?? this.producto,
      cantidad: this.cantidad,
      precioUnitario: this.precioUnitario,
      precioTotal: this.precioTotal,
    };
  }
}

export { ItemPedido };
