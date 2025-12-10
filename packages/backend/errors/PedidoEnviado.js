export class PedidoEnviado extends Error {
  constructor(id) {
    super();
    this.message = "El pedido con id: " + id + " NO puede cambiar a ENVIADO.";
  }
}
