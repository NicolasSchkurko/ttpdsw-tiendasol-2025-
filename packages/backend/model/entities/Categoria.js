export default class Categoria{
    /*   
    @param {String} nombre
   */
    
    #nombre
    constructor(nombre){
        this.#nombre = nombre
    }

    get nombre(){
        return this.#nombre
    }
}