import ProductDetail from "../ProductDetail/ProductDetail";
import './ProductPage.css'
import { useNavigate } from "react-router";

export default function ProductPage(){
    const navigate = useNavigate();

    const handleClick = () =>{
        navigate(`/`)
    }

    return(
        <div className="product-page-container">
            <ProductDetail />
            <button className="back-botton" onClick={handleClick}>
                Volver
            </button>
        </div>
    )
}