import './Home.css'
import ProductCarousel from "../Components/ProductCarousel/ProductCarousel"
import { useEffect, useState, useMemo } from "react";
// Asumo que tu mock de productos está en este servicio
import { getProductsSlowly } from "../Service/ProductosService" 
import Loading from '../Components/Loading/Loading'
import Filter from '../Components/Filters/Filter';


const Home = ({ appliedFilter}) => { 
    

    // Renombramos 'products' a 'allProducts' para más claridad
    const [allProducts, setAllProducts] = useState([])
    const [page, setPage] = useState(0)
    const [loading, setLoading] = useState(true)
    const itemsPerPage = 8  //Constante por si queremos modificarla a conveniencia

    useEffect(() => {
        const cargarProductos = async () => {
            const products = await getProductsSlowly();
            setAllProducts(products);
            setLoading(false);
        };
        cargarProductos();
    }, []);

    // 3. LÓGICA DE FILTRADO
    const [filtros, setFiltros] = useState({});
    // Filtramos la lista COMPLETA usando el 'appliedFilter'
    const filteredProducts = useMemo(() => {
        return allProducts.filter(product => {
            const cumpleTexto = !appliedFilter || product.name.toLowerCase().includes(appliedFilter.toLowerCase());
            const cumpleCategoria = !filtros.categoria || product.categoria === filtros.categoria;
            const cumpleMin = !filtros.precioMin || product.precio >= filtros.precioMin;
            const cumpleMax = !filtros.precioMax || product.precio <= filtros.precioMax;
            return cumpleTexto && cumpleCategoria && cumpleMin && cumpleMax;
        });
    }, [allProducts, appliedFilter, filtros]);

    // 4. EFECTO PARA RESETEAR LA PÁGINA
    // Si el filtro (appliedFilter) cambia, volvemos a la página 1
    useEffect(() => {
        setPage(0);
    }, [appliedFilter, filtros]);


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
            <Filter productos={allProducts} onFilterChange={setFiltros} />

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
