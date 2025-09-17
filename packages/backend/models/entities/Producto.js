class Producto {
  /**
   *
   * @param {String} id
   * @param {Usuario} vendedor
   * @param {String} titulo 
   * @param {String} descripcion 
   * @param {Double} precio
   * @param {Categoria[]} categorias // TODO: implementar clase Categoria
   * @param {TipoMoneda} moneda
   * @param {Integer} stock
   * @param {String[]} fotos // Se van a guardar como urls supongo.
   * @param {Boolean} disponible

   */

    #id
    #vendedor
    #titulo
    #descripcion
    #precioUnitario
    #categorias
    #moneda
    #stock
    #fotos
    #disponible

    constructor(
        id,
        vendedor,
        titulo,
        descripcion,
        precioUnitario,
        categorias = [],
        moneda,
        stock,
        fotos = [],
        disponible = true,
    ) {
        this.#id = id
        this.#vendedor = vendedor
        this.#titulo = titulo
        this.#descripcion = descripcion
        this.#precioUnitario = precioUnitario
        this.#categorias = categorias
        this.#moneda = moneda
        this.#stock = stock
        this.#fotos = fotos
        this.#disponible = disponible
    }

    estaDisponible(cantidad) {
        return this.#disponible && this.#stock >= cantidad
    }

    reducirStock(cantidad) {
        if(cantidad <= 0){
            throw new Error(`La cantidad debe ser mayor a 0`)
        }

        if (cantidad > this.#stock) {
            throw new Error(`No hay suficiente stock para el producto ${this.#titulo}`)
        }
        
        this.#stock -= cantidad
        
        this.#disponible = this.#stock > 0
    }

    aumentarStock(cantidad) {
        this.#stock += cantidad
        if (this.#stock > 0) {
            this.#disponible = true
        }
    }

    tieneStock(cantidad){
        return this.#stock >= cantidad
    }

    get precioUnitario(){
        return this.#precioUnitario
    }

    get stock(){
        return this.#stock
    }

    get descripcion(){
        return this.#descripcion
    }
    
    get titulo(){
        return this.#titulo
    }

    get vendedor(){
        return this.#vendedor
    }

    get id() {
        return this.#id;
    }

    toJSON() {
        return {
            id: this.#id,
            vendedor: this.#vendedor?.toJSON?.() ?? this.#vendedor,
            titulo: this.#titulo,
            descripcion: this.#descripcion,
            precioUnitario: this.#precioUnitario,
            categorias: this.#categorias,
            moneda: this.#moneda,
            stock: this.#stock,
            fotos: this.#fotos,
            disponible: this.#disponible
  };
}


}


export { Producto }