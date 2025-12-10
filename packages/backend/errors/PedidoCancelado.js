export class PedidoCancelado extends Error {
  constructor(id) {
    super();
    this.message = "El pedido con id: " + id + " NO puede ser CANCELADO.";
  }
}
