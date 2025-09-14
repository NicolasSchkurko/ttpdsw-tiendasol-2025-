import {Notificacion} from './Notificacion'
import {TipoEstadoPedido} from '../../utils/enums'

class FactoryNotificacion {
    crearSegunEstadoPedido(estado) {
        switch (estado) {
            case TipoEstadoPedido.PENDIENTE:
                return "Su pedido está en estado PENDIENTE";

            case TipoEstadoPedido.CONFIRMADO:
                return "Su pedido ha sido CONFIRMADO";

            case TipoEstadoPedido.EN_PREPARACION:
                return "Su pedido se encuentra en PREPARACIÓN";

            case TipoEstadoPedido.ENTREGADO:
                return "Su pedido ha sido ENTREGADO";

            case TipoEstadoPedido.CANCELADO:
                return "Su pedido fue CANCELADO";

            default:
                return "Estado de pedido no reconocido";
        }
    }

    crearSegunEstadoPedido(pedido){
        const mensaje = this.crearSegunEstadoPedido(pedido.estadoPedido) // NOTA EZE: no sabria que mensaje implementar
        const notificacion = new Notificacion(pedido.id , pedido.comprador, mensaje, pedido.comprador.fechaAlta) 
        return notificacion
    }
}

export {FactoryNotificacion}