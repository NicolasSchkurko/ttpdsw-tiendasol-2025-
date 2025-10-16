import { TipoEstadoPedido } from "../../utils/enums.js";
import { ItemPedido } from "./ItemPedido.js";
import { CambioEstadoPedido } from "./CambioEstadoPedido.js";
import { FactoryNotificacion } from "./FactoryNotificacion.js";
import { PedidoEntregado } from "../../errors/PedidoEntregado.js";
import { PedidoEnviado } from "../../errors/PedidoEnviado.js";
import { PedidoCancelado } from "../../errors/PedidoCancelado.js";
import { ErrorDeValidacionUser } from "../../errors/ErrorValidacionUser.js";
import { ErrorItems } from "../../errors/ErrorItems.js";
import { StockInsuficiente } from "../../errors/StockInsuficiente.js";
import { StateCancelado, StateConfirmado, StateEnPreparacion, StateEntregado, StateEnviado, StatePendiente } from "../../utils/statePedido.js";
class Pedido {
  // Declaracion de atributos
  id;
  comprador;
  itemsPedidos;
  total;
  moneda;
  direccionDeEntrega;
  estadoPedido;
  fechaCreacion;
  cambiosEstadoPedido;
  notificaciones;
  statePedido

  constructor(id, comprador, itemsPedidos, moneda, direccionDeEntrega, estadoPedido = TipoEstadoPedido.PENDIENTE) {
    this.id = id;
    this.comprador = comprador;
    this.itemsPedidos = itemsPedidos;
    this.esDelMismoVendedor(); // Se valida que todos los items sean del mismo vendedor
    this.validarStocks();
    this.total = this.calcularTotal();
    this.moneda = moneda;
    this.direccionDeEntrega = direccionDeEntrega;
    this.estadoPedido = estadoPedido;
    this.settearEstado()
    this.fechaCreacion = new Date();
    this.cambiosEstadoPedido = [];
    this.notificaciones = [];
  }

  settearEstado(){
    
    switch(this.estadoPedido){
      case TipoEstadoPedido.ENVIADO:
        this.statePedido = StateEnviado.instancia
        break
      case TipoEstadoPedido.CANCELADO:
        this.statePedido = StateCancelado.instancia
        break
      case TipoEstadoPedido.PENDIENTE:
        this.statePedido = StatePendiente.instancia
        break
      case TipoEstadoPedido.ENTREGADO:
        this.statePedido = StateEntregado.instancia
        break
      case TipoEstadoPedido.EN_PREPARACION:
        this.statePedido = StateEnPreparacion.instancia
        break
      case TipoEstadoPedido.CONFIRMADO:
        this.statePedido = StateConfirmado.instancia
    }
  }

  cambiarState(state){
    this.statePedido = state
  }

  agregarItemPedido(itemPedido) {
    if (!(itemPedido instanceof ItemPedido)) {
      throw new Error("El itemPedido debe ser una instancia de ItemPedido");
    }
    this.itemsPedidos.push(itemPedido);
    this.esDelMismoVendedor(); // Se re-valida al agregar un nuevo item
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
    this.nuevaNotificacion(this);
  }

  nuevaNotificacion(pedido) {
    const factory = new FactoryNotificacion();
    const notificacion = factory.crearSegunPedido(pedido);
    this.notificaciones.push(notificacion);
  }

  marcarComoEnviado(vendedor) {
    console.log("ESTADO ACTUAL:", this.statePedido)
    this.statePedido.marcarComoEnviado(this, vendedor)
    /*
    const respuesta =
      "El id del vendedor no coincide con el vendedor de el/los producto del pedido";
    this.verificarEstado(this.vendedor.id, vendedor.id, respuesta);

    this.actualizarNuevoEstado(
      TipoEstadoPedido.ENVIADO,
      vendedor,
      "El pedido ha sido enviado",
    );
    */
    console.log(this.statePedido)  
  }

  marcarComoCancelado(usuario, motivo) {
    console.log("ESTADO ACTUAL:", this.statePedido)
    this.statePedido.marcarComoCancelado(this, motivo)
    /*
    const respuesta = "El id del usuario no coincide con el usuario del pedido";
    this.verificarEstado(this.comprador.id, usuario.id, respuesta);

    this.actualizarNuevoEstado(TipoEstadoPedido.CANCELADO, usuario, motivo);
    */
    }

  validarStocks() {
    if (!this.itemsPedidos.every((item) => item.haySuficienteStock())) {
      throw new StockInsuficiente(
        "Alguno de los productos no tiene stock suficiente",
      );
    }
    return true;
  }

  get vendedor() {
    if (!this.itemsPedidos || this.itemsPedidos.length === 0) {
      return null;
    }
    return this.itemsPedidos[0].producto.vendedor;
  }

  esDelMismoVendedor() {
    if (this.itemsPedidos.length === 0) {
      return true;
    }

    const vendedorBaseId = this.vendedor.id;
    const respuesta = this.itemsPedidos.every(
      (item) => item.producto.vendedor.id === vendedorBaseId,
    );

    if (!respuesta) {
      throw new ErrorItems();
    }

    return respuesta;
  }

  verificarEstado(id1, id2, respuesta) {
    if (id1 !== id2) {
      throw new ErrorDeValidacionUser(respuesta);
    }

    if (this.estadoPedido === TipoEstadoPedido.ENTREGADO) {
      throw new PedidoEntregado(this.id);
    }
    if (this.estadoPedido === TipoEstadoPedido.ENVIADO) {
      throw new PedidoEnviado(this.id);
    }
    if (this.estadoPedido === TipoEstadoPedido.CANCELADO) {
      throw new PedidoCancelado(this.id);
    }
  }

  toJSON() {
    return {
      id: this.id,
      comprador: this.comprador.toJSON(),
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
