import ProductDetail from "../ProductDetail/ProductDetail";
import './ProductPage.css'
import { useNavigate } from "react-router";

export default function ProductPage({carrito, actualizarCarrito}){
    const navigate = useNavigate();

    const handleClick = () =>{
        navigate(`/productos`)
    }

    return(
        <div className="product-page-container">
            <ProductDetail carrito={carrito} actualizarCarrito={actualizarCarrito}></ProductDetail>
            <button className="back-botton" onClick={handleClick}>
                Volver
            </button>
        </div>
    )
}