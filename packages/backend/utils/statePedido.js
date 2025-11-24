import { PedidoEntregado } from "../errors/PedidoEntregado.js";
import { PedidoEnviado } from "../errors/PedidoEnviado.js";
import { PedidoCancelado } from "../errors/PedidoCancelado.js";
import { TipoEstadoPedido } from "./enums.js";

// Clase Base
class State {
  marcarComoPendiente(pedido) {
    throw new Error("No puede ser cambiado a PENDIENTE.");
  }
  marcarComoConfirmado(pedido) {
    throw new Error("No puede ser cambiado a CONFIRMADO.");
  }
  marcarComoEnPreparacion(pedido) {
    throw new Error("No puede ser cambiado a EN PREPARACIÓN.");
  }
  marcarComoEnviado(pedido, vendedor) {
    throw new PedidoEnviado(pedido.id);
  }
  marcarComoEntregado(pedido) {
    throw new PedidoEntregado(pedido.id);
  }
  marcarComoCancelado(pedido, usuario, motivo) {
    throw new PedidoCancelado(pedido.id);
  }
  marcarComoAceptado(pedido) {
    throw new Error("No puede ser cambiado a EN PROCESO.");
  }
}

// Estados Concretos

class StatePendiente extends State {
  static instancia = new StatePendiente();

  marcarComoAceptado(pedido, usuario) {
    pedido.actualizarNuevoEstado(
      TipoEstadoPedido.EN_PROCESO,
      usuario,
      "El pedido está en preparación",
    );
    pedido.cambiarState(StateEnPreparacion.instancia);
  }

  marcarComoEnviado(pedido, vendedor) {
    pedido.actualizarNuevoEstado(
      TipoEstadoPedido.ENVIADO,
      vendedor,
      "El pedido ha sido enviado",
    );
    pedido.cambiarState(StateEnviado.instancia);
  }

  marcarComoCancelado(pedido, usuario, motivo) {
    pedido.actualizarNuevoEstado(TipoEstadoPedido.CANCELADO, usuario, motivo);
    pedido.cambiarState(StateCancelado.instancia);
  }
}

class StateEnPreparacion extends State {
  static instancia = new StateEnPreparacion();

  marcarComoEnviado(pedido, vendedor) {
    pedido.actualizarNuevoEstado(
      TipoEstadoPedido.ENVIADO,
      vendedor,
      "El pedido ha sido enviado",
    );
    pedido.cambiarState(StateEnviado.instancia);
  }

  marcarComoCancelado(pedido, usuario, motivo) {
    pedido.actualizarNuevoEstado(TipoEstadoPedido.CANCELADO, usuario, motivo);
    pedido.cambiarState(StateCancelado.instancia);
  }
}

class StateConfirmado extends State {
  static instancia = new StateConfirmado();

  marcarComoCancelado(pedido, usuario, motivo) {
    pedido.actualizarNuevoEstado(TipoEstadoPedido.CANCELADO, usuario, motivo);
    pedido.cambiarState(StateCancelado.instancia);
  }
}

class StateEnviado extends State {
  static instancia = new StateEnviado();

  marcarComoEntregado(pedido, usuario) {
    pedido.actualizarNuevoEstado(
      TipoEstadoPedido.ENTREGADO, 
      usuario,
      "Pedido entregado exitosamente"
    );
    pedido.cambiarState(StateEntregado.instancia);
  }

  marcarComoCancelado(pedido, usuario, motivo) {
      pedido.actualizarNuevoEstado(TipoEstadoPedido.CANCELADO, usuario, motivo);
      pedido.cambiarState(StateCancelado.instancia);
  }
}

class StateEntregado extends State {
  static instancia = new StateEntregado();
}

class StateCancelado extends State {
  static instancia = new StateCancelado();
}

export {
  StatePendiente,
  StateEnPreparacion,
  StateConfirmado,
  StateEnviado,
  StateEntregado,
  StateCancelado,
};