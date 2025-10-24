import './Home.css'
import ProductCarousel from "../Components/ProductCarousel/ProductCarousel"
import { useEffect, useState } from "react"
import getProductsSlowly from "../Service/ProductosService"


const Home = () => { 
    const [products, setProductos] = useState([])
    const [loading, setLoading] = useState(true)

    const cargarProductos = async () => {
        const products = await getProductsSlowly()
        setProductos(products)
        setLoading(false)
    }

    useEffect(() =>{
        cargarProductos()
    }, [])

    if(loading){
        return (
        <div className="loading-screen">
            <div className="loading-spinner"></div>
            <p>Cargando productos...</p>
        </div>
        );
    }

    return (
        <>
        <div>
            <h2 className="carousel-title">¡Nuestras sugerencias especiales!</h2>
            <ProductCarousel productos={products} />
        </div>
        </>
    )
}

export default Home