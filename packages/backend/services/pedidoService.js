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
}