import './Checkout.css'

export default function Checkout({carrito, limpiarCarrito, actualizarCarrito}){

    const eliminarProducto = (idProducto) => {
        const nuevoCarrito = carrito.filter(p => p.id !== idProducto);
        actualizarCarrito(nuevoCarrito);
    }

    return(
        <div className="checkout-container">
            <h1>Mi Carrito</h1>
            <table className='checkout-table'>
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Precio</th>
                        <th>Cantidad</th>
                        <th>Subtotal</th>
                        <th>Accion</th>
                    </tr>
                </thead>
                <tbody>
                    {carrito.map((p) => (
                        <tr key={p.id}>
                            <td>{p.name}</td>
                            <td>${p.precio}</td>
                            <td>{p.cantidad}</td>
                            <td>${p.precio * p.cantidad}</td>
                            <td>
                                <button className="generic-button delete" onClick={() => eliminarProducto(p.id)}> Eliminar </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            <div className="checkout-buttons">
                <button onClick={limpiarCarrito} className="generic-button delete">
                    Vaciar carrito
                </button>
                <button className="generic-button clear">
                    Confirmar pedido
                </button>
            </div>
            
        </div>
    )
}