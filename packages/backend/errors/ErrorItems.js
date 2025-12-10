export class ErrorItems extends Error {
  constructor() {
    super();
    this.message =
      "Los productos del pedido no fueron hechos por el mismo vendedor.";
  }
}
