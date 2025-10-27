import './ProductItem.css'
import { useNavigate } from 'react-router-dom'

const ProductItem = ({item}) => {

    const navigate = useNavigate()

    const handleClick = () =>{
        navigate(`/productos/${item.id}`)
    }

    return(
        <div key={item.id} className="product-container" onClick={handleClick}>
            <div className='product-card'>
                <img src={item.img} alt="Producto" className='product-image'></img>
                <div className='product-info'>
                    <h3 className="product-name">{item.name}</h3>
                    <div className="product-details">
                        <span className="product-price">${item.precio}</span>
                    </div>
                </div>
            </div>    
        </div>
    )
} 

export default ProductItem