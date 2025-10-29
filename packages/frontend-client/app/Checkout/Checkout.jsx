"use client"; // Esta página maneja estado, debe ser un Client Component

import styles from './checkout.module.css'; // Importando como CSS Module
import { useState } from 'react';
import Entrega from '../Entrega/Entrega'; // Ajusta la ruta si es necesario
import { useUser } from '../Context/UserContext';
import { useCarrito } from '../providers'; // Importamos el hook del carrito

// Ya no recibe props, obtiene todo del contexto
export default function CheckoutPage() {
    const [mostrarEntrega, setMostrarEntrega] = useState(false);
    
    // 1. Obtenemos todo lo necesario desde los contextos
    const { usuario } = useUser();
    const { carrito, limpiarCarrito, eliminarDelCarrito, actualizarNuevoCarrito } = useCarrito();

    const eliminarProducto = (idProducto) => {
        eliminarDelCarrito(idProducto); // Usamos la función del contexto
        
        // Lógica para ocultar entrega si el carrito queda vacío
        if (carrito.length === 1) { // 1 porque el estado aún no se actualiza
            setMostrarEntrega(false);
        }
    }

    const handleLimpiarCarrito = () => {
        limpiarCarrito();
        setMostrarEntrega(false);
    }

    const handleConfirmar = () => {
        if (carrito.length === 0) {
            // Es mejor no usar alert(). Considera un modal o un <p>
            console.warn('Tu carrito está vacío.');
            return;
        }
        setMostrarEntrega(true);
    }

    // 2. El JSX es casi idéntico, solo cambiamos los nombres de clases
    return(
        <div className={styles['checkout-container']}>
            <h1>Tu carrito de compras{usuario ? `, ${usuario.nombre}` : ''}</h1>
            <table className={styles['checkout-table']}>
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
                                <button className={`${styles['generic-button']} ${styles.delete}`} onClick={() => eliminarProducto(p.id)}> 
                                    Eliminar 
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            <div className={styles['checkout-buttons']}>
                <button onClick={handleLimpiarCarrito} className={`${styles['generic-button']} ${styles.delete}`}>
                    Vaciar carrito
                </button>
                <button onClick={handleConfirmar} className={`${styles['generic-button']} ${styles.clear}`}>
                    Confirmar pedido
                </button>
            </div>
            
            {mostrarEntrega && (
                <div className={styles['entrega-section']}>
                    <Entrega carrito={carrito} usuario={usuario}/>
                </div>
            )}
        </div>
    )
}
