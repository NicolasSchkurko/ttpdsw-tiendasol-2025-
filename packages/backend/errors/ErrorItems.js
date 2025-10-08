export class ErrorItems extends Error {
  constructor(id) {
    super();
    this.message =
      "Los productos del pedido: " +
      id +
      " no fueron hechos por el mismo vendedor.";
  }
}
