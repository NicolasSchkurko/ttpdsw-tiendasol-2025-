export class StockInsuficiente extends Error {
  constructor(nombreProducto) {
    super();
    ((this.message = "Hay insuficiente stock en el producto: "),
      nombreProducto);
  }
}
