import { TipoEstadoPedido } from "../../utils/enums.js";
import { ItemPedido } from "./ItemPedido.js";
import { CambioEstadoPedido } from "./CambioEstadoPedido.js";
import { FactoryNotificacion } from "./FactoryNotificacion.js";
import { PedidoEntregado } from "../../errors/PedidoEntregado.js";

class Pedido {
  //Declaracion de atributos privados (segun el diagrama de clases)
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

  constructor(id, comprador, itemsPedidos, moneda, direccionDeEntrega) {
    this.id = id;
    this.#comprador = comprador;

    this.#itemsPedidos = itemsPedidos;
    this.validarItems(itemsPedidos[0], itemsPedidos);
    this.validarStocks();
    this.#total = this.calcularTotal();
    this.#moneda = moneda;
    this.#direccionDeEntrega = direccionDeEntrega;
    this.#estadoPedido = TipoEstadoPedido.PENDIENTE; // Estado por defecto para pedidos NUEVOS
    this.#fechaCreacion = new Date(); // Fecha por defecto para pedidos NUEVOS
    this.#cambiosEstadoPedido = [];
    this.#notificaciones = [];
  }

  agregarItemPedido(itemPedido) {
    if (!(itemPedido instanceof ItemPedido)) {
      throw new Error("El itemPedido debe ser una instancia de ItemPedido");
    }
    this.validarItems(itemPedido, this.#itemsPedidos);
    this.#itemsPedidos.push(itemPedido);
  }

  validarItems(item, items) {
    const vendedorBaseId = item.producto.vendedor.id;
    const sonTodosDelMismoVendedor = items.every(
      (itemLista) => itemLista.producto.vendedor.id === vendedorBaseId,
    );

    if (!sonTodosDelMismoVendedor) {
      throw new Error("Todos los items deben ser del mismo vendedor");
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

    this.#cambiosEstadoPedido.push(HistorialEstado);

    this.nuevaNotificacion(this);
  }

  nuevaNotificacion(pedido) {
    const factory = new FactoryNotificacion();
    const notificacion = factory.crearSegunPedido(pedido);
    this.#notificaciones.push(notificacion);
  }

  marcarComoEnviado(vendedor) { //todo: agregar mas validaciones. osea un pedido solo puede ser enviado si esta en estado PENDIENTE (creo).
    if (this.vendedor.id !== vendedor.id) {
      throw new Error(
        "El id del vendedor no coincide con el vendedor de el/los producto del pedido",
      );
    } if (this.estadoPedido != TipoEstadoPedido.CANCELADO) {
      throw new Error(
        "El pedido ya fue cancelado",
      );
    }
    this.actualizarNuevoEstado(
      TipoEstadoPedido.ENVIADO,
      vendedor,
      "El pedido ha sido enviado",
    );
  }

  marcarComoCancelado(usuario, motivo) {
    if (this.comprador.id !== usuario.id) {
      throw new Error(
        "El id del usuario no coincide con el usuario del pedido",
      );
    }
    if (this.estadoPedido != TipoEstadoPedido.ENTREGADO) {
      throw new PedidoEntregado(this.id);
    } if (this.estadoPedido != TipoEstadoPedido.ENVIADO) {
      throw new Error(
        "El pedido ya fue enviado",
      );
    }
    this.actualizarNuevoEstado(TipoEstadoPedido.CANCELADO, usuario, motivo);
  }

  validarStocks() {
    for (const item of this.#itemsPedidos) {
      if (!item.haySuficienteStock()) {
        throw new Error(
          `No hay suficiente stock del producto: ${item.producto.titulo}`,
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

  // --- Getters y Setters para reconstrucción del repository ---
  get estadoPedido() {
    return this.#estadoPedido;
  }

  set estadoPedido(nuevoEstado) {
    this.#estadoPedido = nuevoEstado;
  }

  get fechaCreacion() {
    return this.#fechaCreacion;
  }

  set fechaCreacion(nuevaFecha) {
    this.#fechaCreacion = nuevaFecha;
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

  toJSON() {
    return {
      id: this.id,
      comprador: this.comprador.toJSON(),
      itemsPedidos: this.#itemsPedidos.map((item) => item.toJSON?.() ?? item),
      total: this.total,
      moneda: this.moneda,
      direccionDeEntrega: this.direccionDeEntrega,
      estadoPedido: this.estadoPedido,
      fechaCreacion: this.fechaCreacion.toISOString(),
    };
  }
}

export { Pedido };
