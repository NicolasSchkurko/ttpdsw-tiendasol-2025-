import './Checkout.css'

export default function Checkout({carrito, limpiarCarrito}){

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
                    </tr>
                </thead>
                <tbody>
                    {carrito.map((p) => (
                        <tr key={p.id}>
                            <td>{p.name}</td>
                            <td>${p.precio}</td>
                            <td>{p.cantidad}</td>
                            <td>${p.precio * p.cantidad}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            <div className="checkout-buttons">
                <button onClick={limpiarCarrito} className="generic-buttton delate">
                    Vaciar carrito
                </button>
                <button className="generic-buttton clear">
                    Confirmar pedido
                </button>
            </div>
            
        </div>
    )
}