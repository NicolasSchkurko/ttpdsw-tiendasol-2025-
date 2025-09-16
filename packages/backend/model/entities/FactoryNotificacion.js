import {Notificacion} from './Notificacion'
import {TipoEstadoPedido} from '../../utils/enums'

class FactoryNotificacion {
    crearSegunEstadoPedido(pedido) {
        const idPedido = pedido.id; 

        // Usamos el ID del pedido para personalizar el mensaje
        switch (pedido.estadoPedido) {
            case TipoEstadoPedido.PENDIENTE:
                return `Su pedido #${idPedido} está en estado PENDIENTE de confirmación.`;
            
            case TipoEstadoPedido.CONFIRMADO:
                return `¡Buenas noticias! Su pedido #${idPedido} ha sido CONFIRMADO.`;

            case TipoEstadoPedido.EN_PREPARACION:
                return `Su pedido #${idPedido} se encuentra en PREPARACIÓN.`;

            case TipoEstadoPedido.ENTREGADO:
                return `El pedido #${idPedido} ha sido ENTREGADO. ¡Que lo disfrute!`;

            case TipoEstadoPedido.CANCELADO:
                return `Lamentamos informarle que su pedido #${idPedido} fue CANCELADO.`;

            case TipoEstadoPedido.ENVIADO:
                return `¡Buenas noticias! Su pedido #${idPedido} ha sido ENVIADO y está en camino.`;

            default:
                return `El estado de su pedido #${idPedido} ha sido actualizado.`;
        }
    }

    selecionarReceptor(pedido) {
        // Logica para determinar el receptor segun el estado del pedido
        switch (pedido.estadoPedido) {
            case TipoEstadoPedido.CONFIRMADO:
            case TipoEstadoPedido.EN_PREPARACION:
            case TipoEstadoPedido.ENVIADO:
                return pedido.comprador; // Notificar al comprador

            case TipoEstadoPedido.PENDIENTE:
            case TipoEstadoPedido.CANCELADO:
            case TipoEstadoPedido.ENTREGADO:
                return pedido.vendedor; // Notificar al vendedor
            default:
                throw new Error('Estado de pedido no reconocido para seleccionar receptor');
        }
    }

    crearSegunPedido(pedido, receptor){
        const mensaje = this.crearSegunEstadoPedido(pedido.estadoPedido)
        const receptor = this.selecionarReceptor(pedido)
        const notificacion = new Notificacion(pedido.id, receptor, mensaje) 
        return notificacion
    }
}

export {FactoryNotificacion}