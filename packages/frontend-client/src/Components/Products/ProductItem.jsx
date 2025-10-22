import './ProductItem.css'

const ProductItem = ({item}) => {
    return(
        <div key={item.id} className="product-container">
            <div className='product-card'>
                <img src={item.img} alt="Alexa" className='product-image'></img>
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