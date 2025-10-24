import "./ProductCarousel.css"
import ProductItem from "../Products/ProductItem"


export default function ProductCarousel({productos}) {
    return(
        <div className="carousel-container">
            <div className="carousel-wrapper">
                <div className="carousel-viewport">
                    {productos.map((producto) => (<ProductItem  item={producto} key={producto.id}/>))}
                </div>
            </div>
        </div>
    )

}