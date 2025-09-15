import { Pedido } from "../model/entities/Pedido";

export class pedidoService{
    constructor(pedidoRepository){
        this.pedidoRepository = pedidoRepository
    }

    crear(nuevoPedidoJSON){
        const nuevoPedido = new Pedido(
            id = null,                                   //se crea en el repository el id.
            nuevoPedidoJSON.comprador,
            nuevoPedidoJSON.itemsPedidos,
            total = null,
            nuevoPedidoJSON.moneda,
            nuevoPedidoJSON.direccionDeEntrega,
            estadoPedido = null,
            fechaCreacion = null,
            cambiosEstadoPedido = null,
        )
        return this.pedidoRepository.crear(nuevoPedido)
    }
}