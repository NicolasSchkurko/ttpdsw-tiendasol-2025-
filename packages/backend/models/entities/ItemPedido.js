class ItemPedido {
  /**
   *
   * @param {Producto} producto 
   * @param {Integrer} cantidad 
   * @param {Double} precioUnitario // array de ids de items pedidos (cambiar a class item pedido)
   */

    //=== Declaracion atributos privados ===
    #producto
    #cantidad
    #precioUnitario
    
    constructor(
        producto,
        cantidad
    ) {
        this.#producto = producto
        this.#cantidad = cantidad 
        this.#precioUnitario = this.producto.precioUnitario
        if(!this.haySuficienteStock()){
            throw new Error(`No hay suficiente stock del producto`)
        }
    }

    /* 
        Si tenemos en cuenta la inflacion quiza no seria correcto que el precio total sea dinamico,
        eso justificaria pq hay una clase intermedia itemPedido que almacena el precio unitario y no
        solo cantidad y producto (calculando precio dinamicamente)
    */

    subtotal() {
        return this.#cantidad * this.#precioUnitario
    }

    haySuficienteStock() {
        return this.producto.tieneStock(this.cantidad)
    }

    get precioTotal() {
        return this.subtotal()
    }
   
    get cantidad(){
        return this.#cantidad
    }

    get producto(){
        return this.#producto
    }

    toJSON() {
        return {
            producto: this.#producto?.toJSON?.() ?? this.#producto,
            cantidad: this.#cantidad,
            precioUnitario: this.#precioUnitario,
            precioTotal: this.precioTotal
        };
    }
}

export { ItemPedido }