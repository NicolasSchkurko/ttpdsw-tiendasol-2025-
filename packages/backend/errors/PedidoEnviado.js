export default class PedidoEnviado extends Error {
  constructor(id) {
    super();
    this.message = "El pedido con id: " + id + " ya fue enviado.";
  }
}
