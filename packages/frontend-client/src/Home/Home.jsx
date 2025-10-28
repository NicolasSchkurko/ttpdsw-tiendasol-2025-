import './Home.css'
import ProductCarousel from "../Components/ProductCarousel/ProductCarousel"
import { useEffect, useState } from "react"
import { getProductsSlowly } from "../Service/ProductosService"
import Loading from '../Components/Loading/Loading'

const Home = () => { 
    const [products, setProductos] = useState([])
    const [page, setPage] = useState(0)
    const [loading, setLoading] = useState(true)
    const itemsPerPage = 4  //Constante por si queremos modificarla a conveniencia

    const cargarProductos = async () => {
        const products = await getProductsSlowly()
        setProductos(products)
        setLoading(false)
    }

    useEffect(() => {
        cargarProductos()
    }, [])

    if (loading) {
        return <Loading />
    }

    //===Logica de paginacion===
    const startIndex = page * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    const visibleProducts = products.slice(startIndex, endIndex)

    const handleNext = () => {
        if (endIndex < products.length) {
            setPage(prev => prev + 1)
        }
    }

    const handlePrev = () => {
        if (page > 0) {
            setPage(prev => prev - 1)
        }
    }

    return (
        <div className="home-container">
            <h2 className="carousel-title">¡Nuestras sugerencias especiales!</h2>

            <ProductCarousel productos={visibleProducts} />

            <div className="ver-mas-container">
                {page > 0 && (
                    <button className="btn-ver izquierda" onClick={handlePrev}>
                        ← Anterior
                    </button>
                )}
                {endIndex < products.length && (
                    <button className="btn-ver derecha" onClick={handleNext}>
                        Siguiente →
                    </button>
                )}
            </div>

            <p className="page-indicator">
                Página {page + 1} de {Math.ceil(products.length / itemsPerPage)}
            </p>
        </div>
    )
}

export default Home
