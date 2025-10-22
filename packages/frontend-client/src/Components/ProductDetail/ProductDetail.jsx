import "./ProductDetail.css"
import { useParams} from "react-router-dom"
import productos from "../../Mockdata/Productos";

export default function ProductDetail(){
    const {id} = useParams();
    
    const producto = productos.find(p => p.id === parseInt(id));

    if (!producto) return <h2>Producto no encontrado</h2>;

    return(
        <div className="product-detail-container">
            <div className="product-detail-box">
                <img src={producto.img} alt="ALGO" className="product-detail-image"></img>
                <div className="product-detail-info">
                    <h2 className="product-detail-name">{producto.name}</h2>
                    <div className="product-detail-data">
                        <p className="product-detail-description">
                            <strong>Descripcion:</strong> {producto.descripcion}
                        </p>
                        <p><strong>Precio:</strong> ${producto.precio}</p>
                        <p><strong>Stock disponible:</strong> {producto.stock}</p>
                        <p><strong>Vendedor:</strong> {producto.vendedor}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}