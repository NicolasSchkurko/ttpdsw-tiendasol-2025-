import "./ProductCarousel.css"
import productos from "../../Mockdata/Productos"
import ProductItem from "../Products/ProductItem"


export default function ProductCarousel() {
    return(
        <div className="carousel-container">
            <h2 className="carousel-title">¡Nuestras sugerencias especiales!</h2>
            <div className="carousel-wrapper">
                <div className="carousel-viewport">
                    {productos.map((producto) => (<ProductItem  item={producto} key={producto.id}/>))}
                </div>
            </div>
        </div>
    )

}