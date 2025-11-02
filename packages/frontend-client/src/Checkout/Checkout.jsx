import './Checkout.css'
import { useState } from 'react';
import Entrega from '../Entrega/Entrega';
import { useUser } from '../Context/UserContext';
import { useCarrito } from '../Context/CarritoContext';

export default function Checkout(){
    const [mostrarEntrega, setMostrarEntrega] = useState(false);

    const {carrito, actualizarNuevoCarrito, limpiarCarrito} = useCarrito();

    const {usuario} = useUser();

    const eliminarProducto = (idProducto) => {
        const nuevoCarrito = carrito.filter(p => p.id !== idProducto);
        actualizarNuevoCarrito(nuevoCarrito);
        if (nuevoCarrito.length === 0) {
            setMostrarEntrega(false);
        }
    }

    const handleLimpiarCarrito = () => {
        limpiarCarrito();
        setMostrarEntrega(false);
    }

    const handleConfirmar = () => {
        if (carrito.length === 0) {
            alert('Tu carrito está vacío.')
            return
        }
        setMostrarEntrega(true)
    }

    return(
        <div className="checkout-container" lang="es">
            <h1>Tu carrito de compras{usuario ? `, ${usuario.nombre}` : ''}</h1>
            <table className='checkout-table'>
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Precio</th>
                        <th>Cantidad</th>
                        <th>Subtotal</th>
                        <th>Acción</th>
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
                                <button
                                    aria-label={`Eliminar ${p.name} del carrito`} 
                                    className="generic-button delete" 
                                    onClick={() => eliminarProducto(p.id)}
                                > 
                                -
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            <div className="checkout-buttons">
                <button 
                    aria-label="Vaciar el contenido del carrito" 
                    onClick={handleLimpiarCarrito} 
                    className="generic-button delete"
                >
                    Vaciar carrito
                </button>
                <button
                    aria-label="Confirmar el pedido y proceder a la entrega" 
                    onClick={handleConfirmar} 
                    className="generic-button clear"
                >
                    Confirmar pedido
                </button>
            </div>
            
            {mostrarEntrega && (
                <div className="entrega-section">
                    <Entrega carrito={carrito} usuario={usuario} limpiarCarrito={limpiarCarrito}/>
                </div>
            )}

        </div>
    )
}