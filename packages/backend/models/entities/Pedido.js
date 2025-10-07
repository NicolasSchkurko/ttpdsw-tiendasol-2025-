import { TipoEstadoPedido } from "../../utils/enums.js"
import { ItemPedido } from "./ItemPedido.js"
import { CambioEstadoPedido } from "./CambioEstadoPedido.js"
import { FactoryNotificacion } from "./FactoryNotificacion.js"
import { PedidoEntregado } from "../../errors/PedidoEntregado.js"
import { PedidoEnviado } from "../../errors/PedidoEnviado.js"
import { PedidoCancelado } from "../../errors/PedidoCancelado.js"
import { ErrorDeValidacionUser } from "../../errors/ErrorValidacionUser.js"
import { ErrorItems } from "../../errors/ErrorItems.js"
import { StockInsuficiente } from "../../errors/StockInsuficiente.js"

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

  constructor(id, comprador, itemsPedidos, moneda, direccionDeEntrega) {
    this.id = id;
    this.comprador = comprador;
    this.itemsPedidos = itemsPedidos;
    this.validarItems(itemsPedidos[0], itemsPedidos);
    this.validarStocks();
    this.total = this.calcularTotal();
    this.moneda = moneda;
    this.direccionDeEntrega = direccionDeEntrega;
    this.estadoPedido = TipoEstadoPedido.PENDIENTE;
    this.fechaCreacion = new Date();
    this.cambiosEstadoPedido = [];
    this.notificaciones = [];
  }

  agregarItemPedido(itemPedido) {
    if (!(itemPedido instanceof ItemPedido)) {
      throw new Error("El itemPedido debe ser una instancia de ItemPedido");
    }
    this.validarItems(itemPedido, this.itemsPedidos);
    this.itemsPedidos.push(itemPedido);
  }

  validarItems(item, items) {
    const vendedorBaseId = item.producto.vendedor.id;
    const sonTodosDelMismoVendedor = items.every(
      (itemLista) => itemLista.producto.vendedor.id === vendedorBaseId,
    );

    if (!sonTodosDelMismoVendedor) {
      throw new ErrorItems(this.id)
    }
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
    //todo: agregar mas validaciones. osea un pedido solo puede ser enviado si esta en estado PENDIENTE (creo).
    const respuesta = "El id del vendedor no coincide con el vendedor de el/los producto del pedido"

    this.verificarEstado(this.vendedor.id, vendedor.id, respuesta)

    this.actualizarNuevoEstado(
      TipoEstadoPedido.ENVIADO,
      vendedor,
      "El pedido ha sido enviado",
    );
  }

  marcarComoCancelado(usuario, motivo) {
  
    const respuesta = "El id del usuario no coincide con el usuario del pedido"
    
    this.verificarEstado(this.comprador.id, usuario.id, respuesta)

    this.actualizarNuevoEstado(
      TipoEstadoPedido.CANCELADO,
      usuario, 
      motivo)
  }

  validarStocks() {
    if (!this.itemsPedidos.every(item => item.haySuficienteStock()))
      throw new StockInsuficiente('Alguno de los productos no tiene stock suficiente')
    
    return true
  }

  get vendedor() {
    return this.itemsPedidos[0].producto.vendedor
  }

  esDelMismoVendedor(){
    if(this.itemsPedidos.length  === 0){
      throw new Error(`El pedido no contiene items`)
    }

    const vendedorBaseId = this.vendedor.id
    const respuesta = this.itemsPedidos.every((item) => item.producto.vendedor.id === vendedorBaseId)
  
    if(!respuesta){
      throw ErrorItems(this.id)
    }

    return respuesta
  }

  verificarEstado(id1, id2, respuesta){
    if(id1 !== id2){
      throw new ErrorDeValidacionUser(respuesta)
    }

    if (this.estadoPedido == TipoEstadoPedido.ENTREGADO) {
      throw new PedidoEntregado(this.id);
    }
    if (this.estadoPedido == TipoEstadoPedido.ENVIADO) {
      throw new PedidoEnviado(this.id);
    }
    if (this.estadoPedido == TipoEstadoPedido.CANCELADO) {
      throw new PedidoCancelado(this.id);
    }
  }

  esDelMismoVendedor(){
    if(this.itemsPedidos.length  === 0){
      throw new Error(`El pedido no contiene items`)
    }
    if (this.estadoPedido == TipoEstadoPedido.ENVIADO) {
      throw new PedidoEnviado(this.id);
    }
    if (this.estadoPedido == TipoEstadoPedido.CANCELADO) {
      throw new PedidoCancelado(this.id);
    }

   vendedorBaseId = this.vendedor.id
   respuesta = this.itemsPedidos.every((item) => item.producto.vendedor.id === vendedorBaseId)
  
    if(!respuesta){
      throw ErrorItems(this.id)
    }

    return respuesta
  }

  verificarEstado(id1, id2, respuesta){
    if(id1 !== id2){
      throw new ErrorDeValidacionUser(respuesta)
    }

    if (this.estadoPedido == TipoEstadoPedido.ENTREGADO) {
      throw new PedidoEntregado(this.id);
    }
    if (this.estadoPedido == TipoEstadoPedido.ENVIADO) {
      throw new PedidoEnviado(this.id);
    }
    if (this.estadoPedido == TipoEstadoPedido.CANCELADO) {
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
    }
  }
}

export { Pedido };
