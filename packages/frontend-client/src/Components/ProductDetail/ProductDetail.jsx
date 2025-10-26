import "./ProductDetail.css"
import { useParams } from "react-router-dom"
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Loading from "../Loading/Loading";
import getProductsSlowly from "../../Service/ProductosService";

const productoACarrito = (product, cantidad) => ({...product, cantidad})

export default function ProductDetail({carrito, actualizarCarrito}){
    const navegete = useNavigate()

    const {id} = useParams();

    useEffect(() => {
        cargarProductos()
        setCantidad(0)
    }, [id, carrito]) 

    const [cantidad, setCantidad] = useState(1);
    
    const [productos, setProductos] = useState([])

    const [loading, setLoading] = useState(true)

    const cargarProductos = async () => {
        const products = await getProductsSlowly()
        setProductos(products)
        setLoading(false)
    }

    if(loading){
        return(
            <Loading></Loading>
        )
    }

    
    const producto = productos.find(p => p.id === parseInt(id));

    const aumentarCantidad = () => {
        if (cantidad < producto.stock) {
            setCantidad(cantidad + 1);
        }
    }

    const disminuirCantidad = () => {
        if (cantidad > 0) {
            setCantidad(cantidad - 1);
        }
    }

    const agregarACarrito = () => {
        const productoYaEnCarrito = carrito.some(item => item.id === producto.id);

        if (productoYaEnCarrito) {
            alert("Este producto ya está en el carrito"); // alerta que aparece en pantalla, podria mejorarse
            return;
        }

        if(cantidad !==0){
            actualizarCarrito(productoACarrito(producto, cantidad))
            navegete('/checkout')
        }
    }

    if (!producto) return <h2>Producto no encontrado</h2>;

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
                        <p><strong>Vendedor:</strong> {producto.vendedor}</p>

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