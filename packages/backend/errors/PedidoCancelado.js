export default class PedidoCancelado extends Error {
  constructor(id) {
    super();
    this.message = "El pedido con id: " + id + " ya fue cancelado.";
  }
}
