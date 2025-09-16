import {TipoEstadoPedido} from "../../utils/enums"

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

    cancelarPedido(idPedido, usuario, motivo){
        const pedidoCancelado = this.pedidos.find(p => p.id === idPedido)

        if (!pedidoCancelado || pedidoCancelado.estadoPedido === TipoEstadoPedido.ENTREGADO) {
            return null; // o lanzar un error si prefieres
        }

        pedidoCancelado.actualizarNuevoEstado(TipoEstadoPedido.CANCELADO, usuario, motivo)
        
        return pedidoCancelado 
    }

    historialUser(idUser){
        const listaPedidos = this.pedidos.filter(p => p.comprador.id === idUser);
        return listaPedidos
    }
}