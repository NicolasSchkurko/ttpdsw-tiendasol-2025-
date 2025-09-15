import {TipoEstadoPedido} from '../../utils/enum.js'
export class PedidoRepository {
    constructor() {
        this.pedidos = [];
        this.nextId = 1;
    }

     crear(pedido) {
        pedido.id = this.nextId++;
        pedido.fechaCreacion = new Date();
        pedido.total = pedido.calcularTotal();
        pedido.estadoPedido = pedido.actualizarNuevoEstado(TipoEstadoPedido.PENDIENTE, pedido.comprador, "Creacion del pedido");   // no se si el motivo esta bien....
        this.pedidos.push(pedido);
        return pedido;
    }
}