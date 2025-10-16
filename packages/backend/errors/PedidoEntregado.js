export default class PedidoEntregado extends Error {
  constructor(id) {
    super();
    this.message = "El pedido con id: " + id + " ya fue entregado.";
  }
}
