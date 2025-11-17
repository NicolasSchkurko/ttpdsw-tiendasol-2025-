import './Checkout.css'
import { useState } from 'react';
import Entrega from '../Entrega/Entrega';
import { useUser } from '../Context/UserContext';
import { useCarrito } from '../Context/CarritoContext';
import { useEffect } from 'react';
import { getProductsSlowly } from '../Service/ProductosService';
import Loading from '../Components/Loading/Loading';
import WarningAlert from '../Components/Alerts/WarningAlert';

export default function Checkout() {
    const [mensajeAlerta, setMensajeAlerta] = useState('')
    const [mostrarAlerta, setMostrarAlerta] = useState(false)

    const [loading, setLoading] = useState(true)

    const [productos, setProductos] = useState([]);

    const [mostrarEntrega, setMostrarEntrega] = useState(false);

    const { carrito, actualizarNuevoCarrito, limpiarCarrito } = useCarrito();

    const { usuario } = useUser();

    const pedidoDto = {
        compradorId: usuario.id,
        moneda: 'PESO_ARG', // o la que elijas
        direccionDeEntrega: {
            calle: 'Av. Siempre Viva',
            altura: '742',
            codigoPostal: '1234',
            ciudad: 'Springfield',
            provincia: 'Buenos Aires',
            pais: 'Argentina',
        },
        items: carrito.map((item) => ({
            productoId: item.id,
            cantidad: item.cantidad,
        })),
    };


    useEffect(() => {
        const cargarProductos = async () => {
            const prods = await getProductsSlowly();
            setProductos(prods);
            setLoading(false)
        };
        cargarProductos();
    }, []);

    const getProductoPorId = (id) => {
        return productos.find(p => parseInt(p.id) === parseInt(id));
    }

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

    const aumentarCantidad = (idProducto) => {
        const nuevoCarrito = carrito.map(p => {
            if (p.id === idProducto) {
                const producto = getProductoPorId(p.id);
                if (!producto) return p;

                if (p.cantidad < producto.stock) {
                    return { ...p, cantidad: p.cantidad + 1 };
                } else {
                    setMensajeAlerta(`No hay más stock disponible de ${p.name}`);
                    setMostrarAlerta(true)
                }
            }
            return p;
        });

        actualizarNuevoCarrito(nuevoCarrito);
    };

    const disminuirCantidad = (idProducto) => {
        const nuevoCarrito = carrito.map((p) => {
            if (p.id === idProducto) {
                if (p.cantidad > 1) {
                    return { ...p, cantidad: p.cantidad - 1 };
                } else {
                    eliminarProducto(idProducto);
                }
            }
            return p;
        });
        actualizarNuevoCarrito(nuevoCarrito);
    };

    const contarTotalAPagar = () => {
        return carrito.reduce((total, p) => total + p.precio * p.cantidad, 0)
    }

    if (loading) {
        return (
            <Loading></Loading>
        )
    }


    return (
        <div className="checkout-container" lang="es">
            <h1>Tu carrito de compras{usuario ? `, ${usuario.nombre}` : ''}</h1>
            {mostrarAlerta && <WarningAlert tipoMensaje={mensajeAlerta} onClose={() => setMostrarAlerta(false)}></WarningAlert>}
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
                            <td>
                                <div className="quantity-control">
                                    <button
                                        aria-label={`Disminuir cantidad de ${p.name}`}
                                        className="quantity-button"
                                        onClick={() => disminuirCantidad(p.id)}
                                    >
                                        -
                                    </button>
                                    <span className="quantity-value">{p.cantidad}</span>
                                    <button
                                        aria-label={`Aumentar cantidad de ${p.name}`}
                                        className="quantity-button"
                                        onClick={() => aumentarCantidad(p.id)}
                                    >
                                        +
                                    </button>
                                </div>
                            </td>
                            <td>${p.precio * p.cantidad}</td>
                            <td>
                                <button
                                    aria-label={`Eliminar ${p.name} del carrito`}
                                    className="delete-small"
                                    onClick={() => eliminarProducto(p.id)}
                                >
                                    -
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr className="checkout-total-row">
                        <td colSpan="3" style={{ textAlign: 'left', fontWeight: 'bold' }}>
                            Total:
                        </td>
                        <td colSpan="2" style={{ textAlign: 'center', fontWeight: 'bold' }}>
                            ${contarTotalAPagar()}
                        </td>
                    </tr>
                </tfoot>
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
                    <Entrega carrito={carrito} usuario={usuario} limpiarCarrito={limpiarCarrito} />
                </div>
            )}

        </div>
    )
}