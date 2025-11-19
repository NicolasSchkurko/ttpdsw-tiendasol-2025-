import './ProductsPage.css'
import ProductCarousel from "../Components/ProductCarousel/ProductCarousel"
import { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { getProductsSlowly } from "../Service/ProductosService" 
import Loading from '../Components/Loading/Loading'
import Filter from '../Components/Filters/Filter';
import CustomPagination from '../Components/Pagination/Paginacion';

const ProductsPage = ({ appliedFilter }) => { 
    
    const [allProducts, setAllProducts] = useState([])
    const [page, setPage] = useState(0)
    const [loading, setLoading] = useState(true)
    const itemsPerPage = 8 

    // Leer parámetros de la URL
    const [searchParams] = useSearchParams();
    const categoriaURL = searchParams.get('categoria');

    useEffect(() => {
        const cargarProductos = async () => {
            const products = await getProductsSlowly();
            setAllProducts(products);
            setLoading(false);
        };
        cargarProductos();
    }, []);

    // FILTRADO - Inicializar con categoría de URL si existe
    const [filtros, setFiltros] = useState({});
    
    // Actualizar filtros cuando cambie la categoría en URL
    useEffect(() => {
        if (categoriaURL) {
            setFiltros({
                categoria: categoriaURL
            });
        } else {
            // Si no hay categoría en URL, limpiar el filtro de categoría
            setFiltros(prev => {
                const { categoria, ...rest } = prev;
                return rest;
            });
        }
    }, [categoriaURL]);
    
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

    return (
        <div className="products-page-wrapper">
            {/* 1. TÍTULO: Arriba de todo, ocupando el ancho completo */}
            <h1 className="carousel-title">
                {appliedFilter ? `Resultados para "${appliedFilter}"` : "¡Nuestras sugerencias especiales!"}
            </h1>

            {/* 2. CONTENEDOR FLEX: Divide el espacio restante en dos columnas */}
            <div className="home-container">
                
                {/* Columna Izquierda: Filtros */}
                <aside className="sidebar-wrapper">
                    <Filter 
                        productos={allProducts} 
                        onFilterChange={setFiltros}
                        categoriaInicial={categoriaURL || ''}
                    />
                </aside>

                {/* Columna Derecha: Productos y Paginación */}
                <main className="main-content">
                    
                    <ProductCarousel productos={visibleProducts} />

                    {/* Mensaje si no hay resultados */}
                    {filteredProducts.length === 0 && !loading && (
                        <p className="no-products-message">
                            No se encontraron productos para tu búsqueda.
                        </p>
                    )}

                    {/* Paginación */}
                    {filteredProducts.length > 0 && (
                        <CustomPagination 
                            currentPage={page+1}
                            totalPages={Math.ceil(filteredProducts.length/itemsPerPage)}
                            onPageChange={(newPage) => setPage(newPage - 1)}
                        />
                    )}
                </main>
            </div>
        </div>
    )
}

export default ProductsPage