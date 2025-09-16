import {TipoEstadoPedido} from "../../utils/enums.js"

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
        const pedidoBuscado = this.pedidos.find(p => p.id === idPedido)

        if(!pedidoBuscado){
            throw new Error("Pedido no encontrado")
        }

        return pedidoBuscado
    }

    cancelarPedido(idPedido, usuario, motivo){
        const pedidoCancelado = this.pedidos.find(p => p.id === idPedido)

        if (!pedidoCancelado) {
            const error = new Error("No existe pedido")
            error.code = 404
            throw error
        }
        if(pedidoCancelado.estadoPedido === TipoEstadoPedido.ENVIADO){
            const error = new Error("El pedido ya fue enviado")
            error.code = 409
            throw error
        }

        pedidoCancelado.actualizarNuevoEstado(TipoEstadoPedido.CANCELADO, usuario, motivo)
        
        return pedidoCancelado 
    }

    historialUser(idUser){
        const listaPedidos = this.pedidos.filter(p => p.comprador.id === idUser)
        return listaPedidos
    }
}