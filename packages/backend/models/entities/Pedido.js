import { TipoEstadoPedido } from "../../utils/enums.js";
import { ItemPedido } from "./ItemPedido.js";
import { CambioEstadoPedido } from "./CambioEstadoPedido.js";
import { FactoryNotificacion } from "./FactoryNotificacion.js";
import { ErrorDeValidacionUser } from "../../errors/ErrorValidacionUser.js";
import {
  StateCancelado,
  StateConfirmado,
  StateEnPreparacion,
  StateEntregado,
  StateEnviado,
  StatePendiente,
} from "../../utils/statePedido.js";

class Pedido {
  id;
  compradorId;
  vendedorId;
  itemsPedidos;
  total;
  moneda;
  direccionDeEntrega;
  estadoPedido;
  fechaCreacion;
  cambiosEstadoPedido;
  notificaciones;
  statePedido;

  constructor(id, compradorId, vendedorId, itemsPedidos, moneda, direccionDeEntrega, estadoPedido = TipoEstadoPedido.PENDIENTE) {
    this.id = id;
    this.compradorId = compradorId;
    this.vendedorId = vendedorId;
    this.itemsPedidos = itemsPedidos;
    this.total = this.calcularTotal();
    this.moneda = moneda;
    this.direccionDeEntrega = direccionDeEntrega;
    this.estadoPedido = estadoPedido;
    this.settearEstado();
    this.fechaCreacion = new Date();
    this.cambiosEstadoPedido = [];
    this.notificaciones = [];
  }

  settearEstado() {
    switch (this.estadoPedido) {
      case TipoEstadoPedido.ENVIADO:
        this.statePedido = StateEnviado.instancia;
        break;
      case TipoEstadoPedido.CANCELADO:
        this.statePedido = StateCancelado.instancia;
        break;
      case TipoEstadoPedido.PENDIENTE:
        this.statePedido = StatePendiente.instancia;
        break;
      case TipoEstadoPedido.ENTREGADO:
        this.statePedido = StateEntregado.instancia;
        break;
      case TipoEstadoPedido.EN_PREPARACION:
        this.statePedido = StateEnPreparacion.instancia;
        break;
      case TipoEstadoPedido.CONFIRMADO:
        this.statePedido = StateConfirmado.instancia;
        break;
    }
  }

  cambiarState(state) {
    this.statePedido = state;
  }

  agregarItemPedido(itemPedido) {
    if (!(itemPedido instanceof ItemPedido)) {
      throw new Error("El itemPedido debe ser una instancia de ItemPedido");
    }
    this.itemsPedidos.push(itemPedido);
  }

  calcularTotal() {
    return this.itemsPedidos.reduce((acc, item) => acc + item.precioTotal, 0);
  }

  actualizarNuevoEstado(nuevoEstado, usuario, motivo) {
    this.estadoPedido = nuevoEstado;
    const fechaActual = new Date();
    const historialEstado = new CambioEstadoPedido(fechaActual, nuevoEstado, this, usuario, motivo);
    this.cambiosEstadoPedido.push(historialEstado);
  }

  nuevaNotificacion(pedido) {
    const factory = new FactoryNotificacion();
    const notificacion = factory.crearSegunPedido(pedido);
    this.notificaciones.push(notificacion);
  }

  marcarComoEnviado(vendedor) {
    // Validación de identidad del vendedor debe hacerse en el servicio
    this.statePedido.marcarComoEnviado(this, vendedor);
  }

  marcarComoCancelado(usuario, motivo) {
    if (usuario.id !== this.compradorId) {
      throw new ErrorDeValidacionUser("No lo CANCELA el mismo comprador");
    }
    this.statePedido.marcarComoCancelado(this, motivo);
  }

  toJSON() {
    return {
      id: this.id,
      compradorId: this.compradorId,
      vendedorId: this.vendedorId,
      itemsPedidos: this.itemsPedidos.map((item) => item.toJSON?.() ?? item),
      total: this.total,
      moneda: this.moneda,
      direccionDeEntrega: this.direccionDeEntrega,
      estadoPedido: this.estadoPedido,
      fechaCreacion: this.fechaCreacion.toISOString(),
    };
  }
}

export { Pedido };