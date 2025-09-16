export class PedidoRepository {
    constructor() {
        this.pedidos = [];
        this.nextId = 1;
    }

    crear(pedido) {
        pedido.id = this.nextId++;
        this.pedidos.push(pedido);
        return pedido;
    }

    buscarPedido(idPedido){
        const pedidoBuscado = this.pedidos.find(p => p.id === idPedido);

        return pedidoBuscado || null //por no existe el pedido
    }
}