import './Home.css'
import ProductCarousel from "../Components/ProductCarousel/ProductCarousel"
import { useEffect, useState, useMemo } from "react";
import { getProductsSlowly } from "../Service/ProductosService" 
import Loading from '../Components/Loading/Loading'
import Filter from '../Components/Filters/Filter';
import ContentCarousel from '../Carousel/ContentCarousel/ContentCarousel';

const Home = ({ appliedFilter}) => { 
    
    const [allProducts, setAllProducts] = useState([])
    const [page, setPage] = useState(0)
    const [loading, setLoading] = useState(true)
    const itemsPerPage = 8 

    useEffect(() => {
        const cargarProductos = async () => {
            const products = await getProductsSlowly();
            setAllProducts(products);
            setLoading(false);
        };
        cargarProductos();
    }, []);

    // FILTRADO
    const [filtros, setFiltros] = useState({});
    const filteredProducts = useMemo(() => {
        return allProducts.filter(product => {
            const cumpleTexto = !appliedFilter || product.name.toLowerCase().includes(appliedFilter.toLowerCase());
            const cumpleCategoria = !filtros.categoria || product.categoria === filtros.categoria;
            const cumpleMin = !filtros.precioMin || product.precio >= filtros.precioMin;
            const cumpleMax = !filtros.precioMax || product.precio <= filtros.precioMax;
            return cumpleTexto && cumpleCategoria && cumpleMin && cumpleMax;
        });
    }, [allProducts, appliedFilter, filtros]);

    // Si el filtro cambia, volvemos a la página 1
    useEffect(() => {
        setPage(0);
    }, [appliedFilter, filtros]);


    if (loading) {
        return <Loading />
    }

    // PAGINACIÓN (sobre lista FILTRADA)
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
            {/* El filtro ahora es una sidebar */}
            <div>
                <Filter productos={allProducts} onFilterChange={setFiltros} />
            </div>
            {/* ¡¡CAMBIO CRÍTICO!! Envolvemos el resto en <main> */}
            <main className="main-content">
                {/* Título dinámico */}
                <h1 className="carousel-title">
                    {appliedFilter ? `Resultados para "${appliedFilter}"` : "¡Nuestras sugerencias especiales!"}
                </h1>

                <div carousel-wrapper>
                    <ContentCarousel />
                </div>

                <ProductCarousel productos={visibleProducts} />

                {/* Mensaje si no hay resultados */}
                {filteredProducts.length === 0 && !loading && (
                    <p className="no-products-message">
                        No se encontraron productos para tu búsqueda.
                    </p>
                )}

                {/* Ocultamos la paginación si no hay resultados */}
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
            </main>
        </div>
    )
}

export default Home