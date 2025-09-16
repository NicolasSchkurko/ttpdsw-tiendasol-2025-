class Notificacion {
     /**
    * @param {String} id 
    * @param {Usuario} usuarioDestino 
    * @param {String} mensaje 
    * @param {Date} fechaAlta
    * 
    **/
    #id
    #usuarioDestino
    #mensaje
    #fechaAlta
    #leida
    #fechaLeida


    constructor(id, usuarioDestino, mensaje, fechaAlta = new Date()) {
        this.#id = id
        this.#usuarioDestino = usuarioDestino
        this.#mensaje = mensaje
        this.#fechaAlta = fechaAlta
        this.#leida = false
        this.#fechaLeida = null
    }

    
    get id() { return this.#id }
    get usuarioDestino() { return this.#usuarioDestino }
    get mensaje() { return this.#mensaje }
    get fechaAlta() { return this.#fechaAlta }
    get leida() { return this.#leida }
    get fechaLeida() { return this.#fechaLeida }

    
    marcarComoLeida() {
        this.#leida = true
    }
}

export {Notificacion}