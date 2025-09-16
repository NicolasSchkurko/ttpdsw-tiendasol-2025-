class CambioEstadoPedido{
    /**
   * @param {Date} fecha
   * @param {estadoPedido} estado
   * @param {Pedido} pedido
   * @param {Usuario} usuario 
   * @param {String} motivo   
   */

    #fecha
    #estado
    #pedido
    #usuario
    #motivo

    constructor(fecha, estado, pedido, usuario, motivo){
        this.#fecha = fecha
        this.#estado = estado
        this.#pedido = pedido
        this.#usuario = usuario
        this.#motivo = motivo
    }
}

export {CambioEstadoPedido}