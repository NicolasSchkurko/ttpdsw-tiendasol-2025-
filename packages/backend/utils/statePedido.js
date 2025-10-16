import {PedidoEntregado} from "../errors/PedidoEntregado.js"
import {PedidoEnviado} from "../errors/PedidoEnviado.js"
import {PedidoCancelado} from "../errors/PedidoCancelado.js"
import { TipoEstadoPedido } from "./enums.js"

//NOTA Eze: pense aplicar State junto a un Singleton por temas de memoria y de no hacer constantemente new State
// que solo exista un punto de acceso

class State{
    marcarComoPendiente(pedido){
        throw new Error("No puede ser cambiado a PENDIENTE.")
    }

    marcarComoConfirmado(pedido){
        throw new Error("No puede ser cambiado a CONFIRMADO.")
    }

    marcarComoEnPreparacion(pedido){
        throw new Error("No puede ser cambiado a EN PREPARRACION.")
    }

    marcarComoEnviado(pedido, vendedor){
        throw new PedidoEnviado(pedido.id)
    }

    marcarComoEntregado(pedido){
        throw new PedidoEntregado(pedido.id)
    }

    marcarComoCancelado(pedido, motivo){
        throw new PedidoCancelado(pedido.id)
    }
}

class StatePendiente extends State{
    static instancia = new StatePendiente()

    marcarComoEnviado(pedido, vendedor){
        pedido.actualizarNuevoEstado(
        TipoEstadoPedido.ENVIADO,
        vendedor,
        "El pedido ha sido enviado");
        
        pedido.cambiarState(StateEnviado.instancia)
    }

    marcarComoCancelado(pedido, motivo){
        pedido.actualizarNuevoEstado(
            TipoEstadoPedido.CANCELADO,
            pedido.usuario, 
            motivo);

        pedido.cambiarState(StateCancelado.instancia)
    }

}

class StateEnviado extends State{
    static instancia = new StateEnviado()
}

class StateEnPreparacion extends State{
    static instancia = new StateEnPreparacion()

    marcarComoEnviado(pedido, vendedor){
        pedido.actualizarNuevoEstado(
        TipoEstadoPedido.ENVIADO,
        vendedor,
        "El pedido ha sido enviado");
        pedido.cambiarState(StateEnviado.instancia)
    }

    marcarComoCancelado(pedido, motivo){
        pedido.actualizarNuevoEstado(
            TipoEstadoPedido.CANCELADO,
            pedido.usuario, 
            motivo);

        pedido.cambiarState(StateCancelado.instancia)
    }
}

class StateConfirmado extends State{
    static instancia = new StateConfirmado()

    marcarComoEnPreparacion(pedido){
        pedido.actualizarNuevoEstado(
            TipoEstadoPedido.CANCELADO,
            pedido.usuario, 
            "El pedido es En Preparacion");
        pedido.cambiarState(StateEnPreparacion.instancia)
    }

    marcarComoCancelado(pedido, motivo){
        pedido.actualizarNuevoEstado(
            TipoEstadoPedido.CANCELADO,
            pedido.usuario, 
            motivo);
        pedido.cambiarState(StateCancelado.instancia)
    }
}

class StateEntregado extends State{
    static instancia = new StateEntregado()
}

class StateCancelado extends State{
    static instancia = new StateCancelado()
}

export {StateEnPreparacion, StateConfirmado, StateCancelado, StateEntregado, StateEnviado, StatePendiente}