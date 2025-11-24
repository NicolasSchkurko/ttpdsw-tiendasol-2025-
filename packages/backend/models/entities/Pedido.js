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
    
    this.cambiosEstadoPedido = [];
    this.notificaciones = [];
    
    this.settearEstado(); 
    
    this.fechaCreacion = new Date();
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
      case TipoEstadoPedido.EN_PROCESO:
        this.statePedido = StateEnPreparacion.instancia;
        break;
      case TipoEstadoPedido.CONFIRMADO:
        this.statePedido = StateConfirmado.instancia;
        break;
      default:
        console.warn(`Estado desconocido "${this.estadoPedido}", seteando PENDIENTE.`);
        this.statePedido = StatePendiente.instancia;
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
    this.settearEstado();
  }

  nuevaNotificacion(pedido) {
    const factory = new FactoryNotificacion();
    const notificacion = factory.crearSegunPedido(pedido);
    this.notificaciones.push(notificacion);
  }

  // --- MÉTODOS CON VALIDACIÓN CORREGIDA (Uso de String()) ---

  marcarComoEnviado(vendedor) {
    // Validamos como String para evitar error si uno es '2' y el otro 2
    if (String(vendedor.id) !== String(this.vendedorId)) {
       throw new ErrorDeValidacionUser("Solo el vendedor puede marcar el pedido como enviado.");
    }
    this.statePedido.marcarComoEnviado(this, vendedor);
  }

  marcarComoCancelado(usuario, motivo) {
    const idUsuario = String(usuario.id);
    const esComprador = idUsuario === String(this.compradorId);
    const esVendedor = idUsuario === String(this.vendedorId);

    if (!esComprador && !esVendedor) {
      throw new ErrorDeValidacionUser(
        "Solo el comprador o vendedor pueden cancelar el pedido",
      );
    }
    this.statePedido.marcarComoCancelado(this, usuario, motivo);
  }

  marcarComoAceptado(usuario) {
    if (String(usuario.id) !== String(this.vendedorId)) {
      console.log(`Fallo auth: Usuario ${usuario.id} vs Vendedor ${this.vendedorId}`); // Debug opcional
      throw new ErrorDeValidacionUser(
        "Solo el vendedor puede aceptar el pedido.",
      );
    }
    this.statePedido.marcarComoAceptado(this, usuario);
  }

  marcarComoEntregado(usuario) {
    if (String(usuario.id) !== String(this.compradorId)) {
      throw new ErrorDeValidacionUser(
        "Solo el comprador puede confirmar la recepción.",
      );
    }
    this.statePedido.marcarComoEntregado(this, usuario);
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
      fechaCreacion: this.fechaCreacion instanceof Date ? this.fechaCreacion.toISOString() : this.fechaCreacion,
    };
  }
}

export { Pedido };