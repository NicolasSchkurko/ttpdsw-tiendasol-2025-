
import { TipoMoneda } from '../../utils/enum.js'
import { TipoEstadoPedido } from '../../utils/enum.js'
import { ItemPedido } from './ItemPedido.js'
import dayjs from 'dayjs'
import {CambioEstadoPedido} from './CambioEstadoPedido.js'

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
   */
   
    //=== Declaracion de atributos privadas (segun el diagrama de clases) ===
    #id
    #comprador
    #itemsPedidos
    #total
    #moneda
    #direccionDeEntrega
    #estadoPedido
    #fechaCreacion
    #cambiosEstadoPedido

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
        this.#id = id
        this.#comprador = comprador
        this.#itemsPedidos = itemsPedidos

        if(!this.validarStock()){
            throw new Error(`No hay suficiente stock en todos los productos`)
        }

        this.#total = total
        this.#moneda = moneda
        this.#direccionDeEntrega = direccionDeEntrega
        this.#estadoPedido = estadoPedido
        this.#fechaCreacion = fechaCreacion
        this.#cambiosEstadoPedido = cambiosEstadoPedido
    }


    calcularTotal() {
        return this.#itemsPedidos.reduce((acc, item) => acc + item.precioTotal, 0)
    }

    actualizarNuevoEstado(nuevoEstado, usuario, motivo) {
        this.#estadoPedido = nuevoEstado
        
        const fechaActual = new Date()

        const HistorialEstado = new CambioEstadoPedido(fechaActual, nuevoEstado, this, usuario, motivo)

        this.#cambiosEstadoPedido.push(HistorialEstado) // CambiosEstadoPedido deberia tener su propio metodo para gestionar esto
    }

    validarStock() {
        for (const item of this.#itemsPedidos) {
            if (!item.producto.tieneStock(this.cantidad)) {
                return false
            }
        }
        return true
    }

    get comprador(){
        return this.#comprador
    }

    get id(){
        return this.#id
    }

    get estadoPedido(){
        return this.#estadoPedido
    }

    get total(){
        return this.#total
    }

    get moneda(){
        return this.#moneda
    }

    get direccionDeEntrega(){
        return this.#direccionDeEntrega
    }

    get fechaCreacion(){
        return this.#fechaCreacion
    }
}



export { Pedido }