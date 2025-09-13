
import { TipoMoneda } from '../../utils/enum.js'
import { TipoEstadoPedido } from '../../utils/enum.js'
import dayjs from 'dayjs'

class Pedido {
  /**
   *
   * @param {Strin} id
   * @param {String} comprador // Usuario que realiza el pedido (cambiaro a class usuario)
   * @param {String[]} itemsPedidos // array de ids de items pedidos (cambiar a class item pedido)
   * @param {Double} total
   * @param {TipoMoneda} moneda
   * @param {String} direccionDeEntrega // cambiar a class DireccionDeEntrega
   * @param {TipoEstadoPedido} estadoPedido
   * @param {dayjs.Dayjs} fechaCreacion
   * @param {String[]} cambioEstadoPedido // cambiar a clase CambioEstadoPedido
   */
    constructor(
        id,
        comprador,
        itemsPedidos,
        total,
        moneda,
        direccionDeEntrega,
        estadoPedido = TipoEstadoPedido.PENDIENTE,
        fechaCreacion,
        cambiosEstadoPedido = [],
    ) {
        this.id = id
        this.comprador = comprador
        this.itemsPedidos = itemsPedidos
        this.total = total
        this.moneda = moneda
        this.direccionDeEntrega = direccionDeEntrega
        this.estadoPedido = estadoPedido
        this.fechaCreacion = fechaCreacion
        this.cambiosEstadoPedido = cambiosEstadoPedido
    }


    calcularTotal() {
        this.total = this.itemsPedidos.reduce((acc, item) => acc + item.precioTotal, 0)
    }

    actualizarNuevoEstado(nuevoEstado) {
        this.estadoPedido = nuevoEstado
        this.cambiosEstadoPedido.push(cambioEstado) // CambiosEstadoPedido deberia tener su propio metodo para gestionar esto
    }

    validarStock() {
        for (const item of this.itemsPedidos) {
            if (item.cantidad > item.producto.stock) {
                throw new Error(`No hay suficiente stock para el producto ${item.producto.nombre}`)
            }
        }
    }
}

export { Pedido }