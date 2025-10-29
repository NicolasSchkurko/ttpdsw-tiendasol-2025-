import './Home.css'
import ProductCarousel from "../Components/ProductCarousel/ProductCarousel"
import { useEffect, useState } from "react"
// Asumo que tu mock de productos está en este servicio
import { getProductsSlowly } from "../Service/ProductosService" 
import Loading from '../Components/Loading/Loading'
// 1. Importamos el hook para recibir el filtro
import { useOutletContext } from 'react-router-dom'

const Home = () => { 
    // 2. Recibimos el 'appliedFilter' (el término buscado con "Enter")
    const { appliedFilter } = useOutletContext();

    // Renombramos 'products' a 'allProducts' para más claridad
    const [allProducts, setAllProducts] = useState([])
    const [page, setPage] = useState(0)
    const [loading, setLoading] = useState(true)
    const itemsPerPage = 4  //Constante por si queremos modificarla a conveniencia

    const cargarProductos = async () => {
        const products = await getProductsSlowly() 
        setAllProducts(products)
        setLoading(false)
    }

    useEffect(() => {
        cargarProductos()
    }, [])

    // 3. LÓGICA DE FILTRADO
    // Filtramos la lista COMPLETA usando el 'appliedFilter'
    const filteredProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes(
            (appliedFilter || '').toLowerCase()
        )
    );

    // 4. EFECTO PARA RESETEAR LA PÁGINA
    // Si el filtro (appliedFilter) cambia, volvemos a la página 1
    useEffect(() => {
        setPage(0);
    }, [appliedFilter]);


    if (loading) {
        return <Loading />
    }

    // 5. LÓGICA DE PAGINACIÓN (sobre la lista FILTRADA)
    const startIndex = page * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    const visibleProducts = filteredProducts.slice(startIndex, endIndex)

    const handleNext = () => {
        if (endIndex < filteredProducts.length) {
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
            {/* 6. Título dinámico */}
            <h1 className="carousel-title">
                {appliedFilter ? `Resultados para "${appliedFilter}"` : "¡Nuestras sugerencias especiales!"}
            </h1>

            <ProductCarousel productos={visibleProducts} />

            {/* 7. Mensaje si no hay resultados */}
            {filteredProducts.length === 0 && !loading && (
                <p className="no-products-message">
                    No se encontraron productos para tu búsqueda.
                </p>
            )}

            {/* 8. Ocultamos la paginación si no hay resultados */}
            {filteredProducts.length > 0 && (
                <>
                    <div className="ver-mas-container">
                        {page > 0 && (
                            <button className="btn-ver izquierda" onClick={handlePrev}>
                                ← Anterior
                            </button>
                        )}
                        {endIndex < filteredProducts.length && (
                            <button className="btn-ver derecha" onClick={handleNext}>
                                Siguiente →
                            </button>
                        )}
                    </div>

                    <p className="page-indicator">
                        Página {page + 1} de {Math.ceil(filteredProducts.length / itemsPerPage)}
                    </p>
                </>
            )}
        </div>
    )
}

export default Home
