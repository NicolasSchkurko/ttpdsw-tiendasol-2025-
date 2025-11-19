export class ProductoNoExiste extends Error {
  constructor(id) {
    super();
    this.message = "El producto con id: " + id + " no existe.";
  }
}
