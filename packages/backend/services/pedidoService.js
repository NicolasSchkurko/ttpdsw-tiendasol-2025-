import { Pedido } from "../model/entities/Pedido";

export class pedidoService{
    constructor(pedidoRepository){
        this.pedidoRepository = pedidoRepository
    }

    crear(nuevoPedidoJSON){
        const nuevoPedido = new Pedido(
            nuevoPedidoJSON.comprador,
            nuevoPedidoJSON.itemsPedidos,
            nuevoPedidoJSON.moneda,
            nuevoPedidoJSON.direccionDeEntrega,
        )
        return this.pedidoRepository.crear(nuevoPedido)
    }

    consultar(consultaPedidoJSON){
        const id = consultaPedidoJSON.id // esperamos algo como { id: 1 }
        const pedido = this.pedidoRepository.buscarPedido(id)
        return pedido || null
    }

    cancelar(cancelacionPedidoJSON){
        const id = cancelacionPedidoJSON.id
        const usuario = cancelacionPedidoJSON.usuario
        const motivo = cancelacionPedidoJSON.motivo
        const pedido = this.pedidoRepository.cancelarPedido(id, usuario, motivo)
        
        return pedido
    }

    buscarLista(userJSON){
        const idUser = userJSON.id
        const listaPedido = this.pedidoRepository.historialUser(idUser)

        return listaPedido
    }
}