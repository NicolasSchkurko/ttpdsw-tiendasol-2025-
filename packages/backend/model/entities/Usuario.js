class Usuario{
    /**
   *
   * @param {String} id
   * @param {String} nombre
   * @param {String} email
   * @param {String} telefono 
   * @param {TipoUsuario} tipo // ENUM 
   * @param {Date} fechaAlta 

   */

    #id
    #nombre
    #email
    #telefono
    #tipo
    #fechaAlta

    constructor(id, nombre, email, telefono, tipo, fechaAlta){
        this.#id = id
        this.#nombre = nombre
        this.#email = email
        this.#telefono = telefono
        this.#fechaAlta = fechaAlta
    }
}