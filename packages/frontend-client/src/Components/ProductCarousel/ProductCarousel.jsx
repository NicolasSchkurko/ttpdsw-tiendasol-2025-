import "./ProductCarousel.css"
import ProductCard from "../Cards/CardProduct/ProductCard"

export default function ProductCarousel({productos}) {
    return(
        <div className="carousel-container">
            <div className="carousel-wrapper">
                <div className="carousel-viewport">
                    {productos.map((producto) => (<ProductCard item={producto} key={producto.id}/>))}
                </div>
            </div>
        </div>
    )

}