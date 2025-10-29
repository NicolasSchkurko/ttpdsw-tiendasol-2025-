"use client"; 

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation"; 
import styles from './page.module.css'; // Usamos el CSS unificado
import Loading from "../../components/Loading"; 
import getProductsSlowly from "../../../Service/ProductosService"; 
import { useCarrito } from "../../providers"; 

const productoACarrito = (product, cantidad) => ({...product, cantidad})

export default function ProductDetailPage() { 
    const router = useRouter(); 
    const params = useParams(); 
    const { id } = params;

    const { carrito, actualizarCarrito } = useCarrito();

    useEffect(() => {
        cargarProductos();
        setCantidad(1); 
    }, [id]); 

    const [cantidad, setCantidad] = useState(1);
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);

    const cargarProductos = async () => {
        setLoading(true); 
        const products = await getProductsSlowly();
        setProductos(products);
        setLoading(false);
    }

    // Lógica del botón "Volver" de ProductPage.jsx
    const handleVolverClick = () =>{
        router.push(`/productos`) // Usa router.push
    }

    if (loading) {
        return <Loading />;
    }
    
    const producto = productos.find(p => p.id === parseInt(id));

    const aumentarCantidad = () => {
        if (producto && cantidad < producto.stock) {
            setCantidad(cantidad + 1);
        }
    }

    const disminuirCantidad = () => {
        if (cantidad > 1) { 
            setCantidad(cantidad - 1);
        }
    }

    const agregarACarrito = () => {
        if (!producto) return;
        const productoYaEnCarrito = carrito.some(item => item.id === producto.id);

        if (productoYaEnCarrito) {
            alert("Este producto ya está en el carrito"); 
            return;
        }

        if (cantidad !== 0) {
            actualizarCarrito(productoACarrito(producto, cantidad));
            router.push('/checkout'); 
        }
    }

    if (!producto) return <h2>Producto no encontrado</h2>;

    // AHORA devolvemos la ESTRUCTURA UNIFICADA
    // (El contenedor de ProductPage + el contenido de ProductDetail + el botón)
    return(
        <div className={styles['product-page-container']}>
            <div className={styles['product-detail-container']}>
                <div className={styles['product-detail-box']}>
                    <img src={producto.img} alt="Producto" className={styles['product-detail-image']}></img>
                    <div className={styles['product-detail-info']}>
                        <h2 className={styles['product-detail-name']}>{producto.name}</h2>
                        <div className={styles['product-detail-data']}>

                            <p className={styles['product-detail-description']}>
                                <strong>Descripcion:</strong> {producto.descripcion}
                            </p>
                            <p><strong>Precio:</strong> ${producto.precio}</p>
                            <p><strong>Stock disponible:</strong> {producto.stock}</p>

                            <div className={styles['product-detail-quantity-container']}>
                                <div className={styles['product-detail-quantity']}>
                                    <button onClick={disminuirCantidad}>-</button>
                                    <span className={styles['cantidad-valor']}>{cantidad}</span>
                                    <button onClick={aumentarCantidad}>+</button>
                                </div>  
                                <div className={styles['add-to-cart']}>
                                    <button onClick={agregarACarrito}><strong>Agregar al carrito</strong></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Botón "Volver" de ProductPage.jsx */}
            <button className={styles['back-button']} onClick={handleVolverClick}>
                Volver
            </button>
        </div>
    )
}

