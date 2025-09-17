import { TipoEstadoPedido } from "../../utils/enums.js";
import { ItemPedido } from "./ItemPedido.js";
//import dayjs from 'dayjs'
import { CambioEstadoPedido } from "./CambioEstadoPedido.js";
import { FactoryNotificacion } from "./FactoryNotificacion.js";

class Pedido {
  /**
   *
   * @param {String} id
   * @param {Usuario} comprador
   * @param {ItemPedido[]} itemsPedidos
   * @param {Double} total
   * @param {TipoMoneda} moneda
   * @param {DireccionDeEntrega} direccionDeEntrega     //TODO: implementar clase DireccionDeEntrega
   * @param {TipoEstadoPedido} estadoPedido
   * @param {dayjs.Dayjs} fechaCreacion
   * @param {CambioEstadoPedido[]} cambioEstadoPedido  //TODO: implementar clase CambioEstadoPedido
   * @param {Notificacion[]} notificaciones  //TODO: implementar clase CambioEstadoPedido

   */

  //=== Declaracion de atributos privadas (segun el diagrama de clases) ===
  id;
  #comprador;
  #itemsPedidos;
  #total;
  #moneda;
  #direccionDeEntrega;
  #estadoPedido;
  #fechaCreacion;
  #cambiosEstadoPedido;
  #notificaciones;

  constructor(id, comprador, itemsPedidos, moneda, direccionDeEntrega, estadoPedido = TipoEstadoPedido.PENDIENTE, fechaCreacion = new Date(), cambiosEstadoPedido = [], notificaciones = []) {
  this.id = id;
  this.#comprador = comprador;
  this.#itemsPedidos = itemsPedidos;
  this.validarItems(itemsPedidos[0], itemsPedidos);
  this.validarStocks();
  this.#total = this.calcularTotal();
  this.#moneda = moneda;
  this.#direccionDeEntrega = direccionDeEntrega;
  this.#estadoPedido = estadoPedido;
  this.#fechaCreacion = new Date(fechaCreacion);
  this.#cambiosEstadoPedido = cambiosEstadoPedido;
  this.#notificaciones = notificaciones;
}


  agregarItemPedido(itemPedido) {
    if (!(itemPedido instanceof ItemPedido)) {
      throw new Error("El itemPedido debe ser una instancia de ItemPedido");
    }
    this.validarItems(itemPedido, this.#itemsPedidos);
    this.#itemsPedidos.push(itemPedido);
  }

  validarItems(item, items) {
    const sonTodosDelMismoVendedor = items.every(
      (itemLista) => itemLista.producto.vendedor == item.producto.vendedor,
    );

    if (!sonTodosDelMismoVendedor) {
      throw new Error("Todos los items deben ser del mismo vendedor");
    }
  }

    validarItems(item, items) {
        const vendedorBaseId = item.producto.vendedor.id;
        const sonTodosDelMismoVendedor = items.every(
            (itemLista) => itemLista.producto.vendedor.id === vendedorBaseId
        );

  if (!sonTodosDelMismoVendedor) {
    throw new Error('Todos los items deben ser del mismo vendedor');
  }
}


  calcularTotal() {
    return this.#itemsPedidos.reduce((acc, item) => acc + item.precioTotal, 0);
  }

  actualizarNuevoEstado(nuevoEstado, usuario, motivo) {
    this.#estadoPedido = nuevoEstado;

    const fechaActual = new Date();

    const HistorialEstado = new CambioEstadoPedido(
      fechaActual,
      nuevoEstado,
      this,
      usuario,
      motivo,
    );

    this.#cambiosEstadoPedido.push(HistorialEstado); // CambiosEstadoPedido deberia tener su propio metodo para gestionar esto

    this.nuevaNotificacion(this); // deberia recibir el usuario receptor
  }

  nuevaNotificacion(pedido) {
    const factory = new FactoryNotificacion();
    const notificacion = factory.crearSegunPedido(pedido);
    this.#notificaciones.push(notificacion); // deberia recibir el usuario receptor
  }

  /* 
        yo lo puse aca pq lo pide el enunciado pero usaria el metodo generico de arriba, validando ahi y que el vendedor llame a 
        al metodo generico en la capa de presentacion limitando los tipos de estado a los que puede actualizar el vendedor
    */
  marcarComoEnviado(vendedor) {
    if (this.#itemsPedidos[0].producto.vendedor !== vendedor) {
      throw new Error(
        "El id del vendedor no coincide con el vendedor de el/los producto del pedido",
      );
    }
    this.actualizarNuevoEstado(
      TipoEstadoPedido.ENVIADO,
      vendedor,
      "El pedido ha sido enviado",
    );
  }

  validarStocks() {
    for (const item of this.#itemsPedidos) {
      if (!item.haySuficienteStock()) {
        throw new Error(
          `No hay suficiente stock del producto:` + item.producto.nombre,
        );
      }
    }
    return true;
  }

  get vendedor() {
    return this.#itemsPedidos[0].producto.vendedor;
  }

  get comprador() {
    return this.#comprador;
  }

  get estadoPedido() {
    return this.#estadoPedido;
  }

  get total() {
    return this.#total;
  }

  get moneda() {
    return this.#moneda;
  }

  get direccionDeEntrega() {
    return this.#direccionDeEntrega;
  }

    get fechaCreacion(){
        return this.#fechaCreacion
    }

    toJSON() {
  return {
    id: this.id,
    comprador: this.comprador.toJSON?.() ?? this.comprador,
    itemsPedidos: this.#itemsPedidos.map(item => item.toJSON?.() ?? item),
    total: this.total,
    moneda: this.moneda,
    direccionDeEntrega: this.direccionDeEntrega,
    estadoPedido: this.estadoPedido,
    fechaCreacion: this.fechaCreacion.toISOString?.() ?? this.fechaCreacion,
    cambiosEstadoPedido: this.#cambiosEstadoPedido.map(c => c.toJSON?.() ?? c),
    notificaciones: this.#notificaciones.map(n => n.toJSON?.() ?? n)
  };
}


  get fechaCreacion() {
    return this.#fechaCreacion;
  }
}

export { Pedido };
