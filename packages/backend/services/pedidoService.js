import { Pedido } from "../model/entities/Pedido";

export class pedidoService{
    constructor(pedidoRepository){
        this.pedidoRepository = pedidoRepository
    }

    crear(nuevoPedidoJSON){
        const nuevoPedido = new Pedido(
            null,                                   //se crea en el repository el id.
            nuevoPedidoJSON.comprador,
            nuevoPedidoJSON.itemsPedidos,
            nuevoPedidoJSON.total,
            nuevoPedidoJSON.moneda,
            nuevoPedidoJSON.direccionDeEntrega
        )
        return this.pedidoRepository.crear(nuevoPedido)
    }
}