class Categoria{
    #nombre
    constructor(nombre){
        this.#nombre = nombre
    }

    get nombre(){
        return this.#nombre
    }
}