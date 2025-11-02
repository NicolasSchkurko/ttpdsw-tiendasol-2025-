import "./ProductDetail.css"
import { useParams } from "react-router-dom"
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Corregido el import
import Loading from "../Loading/Loading";
import { useCarrito } from "../../Context/CarritoContext";
import { getProductById } from "../../Service/ProductosService";
import ErrorLoading from "../ErrorLoading/ErrorLoading";

const productoACarrito = (product, cantidad) => ({...product, cantidad})

export default function ProductDetail(){
    // 1. Corregido el nombre de la variable (typo)
    const navigate = useNavigate(); 

    const {carrito, actualizarCarrito} = useCarrito();

    const {id} = useParams();

    // 2. CORRECCIÓN DE BUGS EN USEEFFECT:
    //    - Se quitó [carrito] de las dependencias. No queremos recargar
    //      todo si solo cambia el carrito.
    //    - Se cambió setCantidad(0) por setCantidad(1) para que resetee
    //      la cantidad a 1 (tu estado inicial) CADA VEZ que el 'id' cambie.
    useEffect(() => {
        cargarProductos();
        setCantidad(1); // Resetea la cantidad a 1 cuando el producto (id) cambia
    }, [id]); // Solo depende de 'id'

    const [cantidad, setCantidad] = useState(1);
    const [producto, setProducto] = useState(null);
    const [loading, setLoading] = useState(true)

    //NOTA: Para cada llamado que hagamos a la Backend, deberiamos usar funciones auxiliares en el service
    const cargarProductos = async () => {
        setLoading(true); // Es buena idea poner el loading en true al INICIO de la carga
        const product = await getProductById(id)
        setProducto(product)
        setLoading(false)
    }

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
            alert("Este producto ya está en el carrito"); 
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
        <div class="product-detail-container">
            <ErrorLoading errorMessage={"Ups... Parece que el producto buscado no existe."}/>
        </div>
    )

    return(
        <div className="product-detail-container">
            <div className="product-detail-box">
                <img src={producto.img} alt="Producto" className="product-detail-image"></img>
                <div className="product-detail-info">
                    <h2 className="product-detail-name">{producto.name}</h2>
                    <div className="product-detail-data">

                        <p className="product-detail-description">
                            <strong>Descripcion:</strong> {producto.descripcion}
                        </p>
                        <p><strong>Precio:</strong> ${producto.precio}</p>
                        <p><strong>Stock disponible:</strong> {producto.stock}</p>

                        <div className="product-detail-quantity-container">
                            <div className="product-detail-quantity">
                                <button onClick={disminuirCantidad}>-</button>
                                <span className="cantidad-valor">{cantidad}</span>
                                <button onClick={aumentarCantidad}>+</button>
                            </div>  
                            <div className="add-to-cart">
                                <button onClick={agregarACarrito}><strong>Agregar al carrito</strong></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}