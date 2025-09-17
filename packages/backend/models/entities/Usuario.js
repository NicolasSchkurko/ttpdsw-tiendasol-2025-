export default class Usuario{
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
        this.#tipo = tipo
        this.#fechaAlta = fechaAlta
    }

    get fechaAlta(){
        return this.#fechaAlta
    }

    get id(){
        return this.#id
    }

    get nombre() {
    return this.#nombre;
  }

    get email() {
        return this.#email;
    }

    get telefono() {
        return this.#telefono;
    }

    get tipo() {
        return this.#tipo;
    }

    toJSON() {
        return {
            id: this.#id,
            nombre: this.#nombre,
            email: this.#email,
            telefono: this.#telefono,
            tipo: this.#tipo,
            fechaAlta: this.#fechaAlta
        };
    }

}

export {Usuario}