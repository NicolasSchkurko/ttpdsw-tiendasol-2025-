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

  constructor(
    id,
    compradorId,
    vendedorId,
    itemsPedidos,
    moneda,
    direccionDeEntrega,
    estadoPedido = TipoEstadoPedido.PENDIENTE,
  ) {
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
    const historialEstado = new CambioEstadoPedido(
      fechaActual,
      nuevoEstado,
      this,
      usuario,
      motivo,
    );
    this.cambiosEstadoPedido.push(historialEstado);
  }

  nuevaNotificacion(pedido) {
    const factory = new FactoryNotificacion();
    const notificacion = factory.crearSegunPedido(pedido);
    this.notificaciones.push(notificacion);
  }

  marcarComoEnviado(vendedor) {
    if (this.estadoPedido === "PENDIENTE") {
      this.actualizarNuevoEstado("EN_PROCESO", vendedor);
    } else if (this.estadoPedido === "EN_PROCESO") {
      this.actualizarNuevoEstado("ENVIADO", vendedor);
    } else {
      throw new ErrorDeValidacionUser(
        "No se puede enviar un pedido en este estado.",
      );
    }
  }

  marcarComoCancelado(usuario, motivo) {
    const esComprador = usuario.id === this.compradorId;
    const esVendedor = usuario.id === this.vendedorId;

    if (!esComprador && !esVendedor) {
      throw new ErrorDeValidacionUser(
        "Solo el comprador o vendedor pueden cancelar el pedido",
      );
    }

    this.actualizarNuevoEstado("CANCELADO", usuario, motivo);
  }

  marcarComoAceptado(usuario) {
    if (usuario.id !== this.compradorId) {
      throw new ErrorDeValidacionUser(
        "Solo el comprador puede aceptar el pedido.",
      );
    }
    this.statePedido.marcarComoAceptado(this, usuario);
  }

  marcarComoEntregado(usuario) {
    if (usuario.id !== this.compradorId) {
      throw new ErrorDeValidacionUser(
        "Solo el comprador puede confirmar la recepción.",
      );
    }

    if (this.estadoPedido !== "ENVIADO") {
      throw new ErrorDeValidacionUser(
        "Solo se puede confirmar pedidos que estén enviados.",
      );
    }

    this.actualizarNuevoEstado("ENTREGADO", usuario);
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
