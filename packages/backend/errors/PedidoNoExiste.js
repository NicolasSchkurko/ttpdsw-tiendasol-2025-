export class PedidoNoExiste extends Error {
  constructor(id) {
    super();
    this.message = "El pedido con id: " + id + " no existe.";
  }
}
