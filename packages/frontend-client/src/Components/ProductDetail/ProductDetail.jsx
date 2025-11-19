import "./ProductDetail.css"
import { useParams } from "react-router-dom"
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Corregido el import
import Loading from "../Loading/Loading";
import { useCarrito } from "../../Context/CarritoContext";
import { getProductById } from "../../Service/ProductosService";
import ErrorLoading from "../ErrorLoading/ErrorLoading";
import WarningAlert from "../Alerts/WarningAlert";

const productoACarrito = (product, cantidad) => ({...product, cantidad})

export default function ProductDetail(){
    const [mostrarAdvertencia, setMostrarAdvertencia] = useState(false)
    
    // 1. Corregido el nombre de la variable (typo)
    const navigate = useNavigate(); 

    const {carrito, actualizarCarrito} = useCarrito();

    const {id} = useParams();

    const [cantidad, setCantidad] = useState(1);
    const [producto, setProducto] = useState(null);
    const [loading, setLoading] = useState(true)

    // 2. CORRECCIÓN DE BUGS EN USEEFFECT:
    //    - Se quitó [carrito] de las dependencias. No queremos recargar
    //      todo si solo cambia el carrito.
    //    - Se cambió setCantidad(0) por setCantidad(1) para que resetee
    //      la cantidad a 1 (tu estado inicial) CADA VEZ que el 'id' cambie.
    
    //NOTA: Para cada llamado que hagamos a la Backend, deberiamos usar funciones auxiliares en el service
    
    useEffect(() => {
        const cargarProductos = async () => {
            setLoading(true);
            const product = await getProductById(id);
            setProducto(product);
            setLoading(false);
        };

        cargarProductos();
        setCantidad(1); // Resetea la cantidad a 1 cuando el producto (id) cambia
    }, [id]); // Solo depende de 'id'


    if(loading){
        return(
            <Loading></Loading>
        )
    }


    const aumentarCantidad = () => {
        if (cantidad < producto.stock) {
            setCantidad(cantidad + 1);
        }
    }

    const disminuirCantidad = () => {
        // 3. CORRECCIÓN LÓGICA:
        //    Cambiado de 'cantidad > 0' a 'cantidad > 1'.
        //    No tiene sentido bajar la cantidad a 0 si 1 es el mínimo para comprar.
        if (cantidad > 1) { 
            setCantidad(cantidad - 1);
        }
    }

    const agregarACarrito = () => {
        const productoYaEnCarrito = carrito.some(item => item.id === producto.id);

        if (productoYaEnCarrito) {
            setMostrarAdvertencia(true)
            return;
        }

        // Esta validación 'if(cantidad !== 0)' ahora es redundante si el mínimo es 1,
        // pero la dejamos por seguridad.
        if(cantidad !== 0){
            actualizarCarrito(productoACarrito(producto, cantidad))
            navigate('/checkout') // 4. Corregido el nombre de la variable
        }
    }

    if (!producto) 
    return (
        <div class="product-detail-container" role="alert">
            <ErrorLoading errorMessage={"Ups... Parece que el producto buscado no existe."}/>
        </div>
    )

    return(
        <div className="product-detail-container">

            {mostrarAdvertencia && (
                <WarningAlert
                    tipoMensaje={`El producto "${producto.name} ya esta en el carrito."`}
                    onClose={() => setMostrarAdvertencia(false)}
                />
            )}

            <div className="product-detail-box">
                <img src={producto.img} alt= {`Producto ${producto.name}`} className="product-detail-image"></img>
                <div className="product-detail-info">
                    <h2 className="product-detail-name">{producto.name}</h2>
                    <div className="product-detail-data">

                        <p className="product-detail-description">
                            <strong>Descripcion:</strong> {producto.descripcion}
                        </p>
                        <p><strong>Precio:</strong> ${producto.precio}</p>
                        <p><strong>Stock disponible:</strong> {producto.stock}</p>
                        <p><strong>Vendedor:</strong> {producto.vendedor}</p>
                        <div className="product-detail-quantity-container">
                            <div 
                                className="product-detail-quantity"
                                role="group"
                                aria-label="Seleccionar cantidad de producto"
                            >
                                <button 
                                    onClick={disminuirCantidad}
                                    aria-label="Disminuir cantidad"
                                    aria-controls="cantidad-producto"
                                    disabled={cantidad <= 1}
                                >
                                    -
                                </button>
                                <span 
                                    className="cantidad-valor"
                                    role="status"
                                    aria-label="polite"
                                >
                                    {cantidad}
                                </span>
                                <button 
                                    onClick={aumentarCantidad}
                                    aria-label="Aumentar cantidad"
                                    aria-controls="cantidad-producto"
                                    disabled={cantidad >= producto.stock}
                                >+
                                </button>
                            </div>  
                            <div className="add-to-cart">
                                <button 
                                    onClick={agregarACarrito}
                                    aria-label={`Agregar ${cantidad} del ${producto.name} al carrito`}
                                >
                                    <strong>Agregar al carrito</strong>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}