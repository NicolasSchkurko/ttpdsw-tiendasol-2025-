import "./ProductsPage.css";
import ProductCarousel from "../Components/ProductCarousel/ProductCarousel";
import { useEffect, useState } from "react"; 
import { useSearchParams } from "react-router-dom";
import { getProductsSlowly } from "../Service/ProductosService";
import Loading from "../Components/Loading/Loading";
import Filter from "../Components/Filters/Filter";
import CustomPagination from "../Components/Pagination/Paginacion";

const ProductsPage = () => {
  // Estado para los productos
  const [products, setProducts] = useState([]);
  
  // Paginación
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const itemsPerPage = 6;
  
  const [loading, setLoading] = useState(true);

  // Filtros y URL
  const [searchParams] = useSearchParams();
  const categoriaURL = searchParams.get("categoria");
  
  // Aquí capturamos lo que viene del Header (?search=...)
  const busquedaURL = searchParams.get("search"); 

  const [filtros, setFiltros] = useState({});

  // 1. Manejo de filtros iniciales por URL (Categoría)
  useEffect(() => {
    if (categoriaURL) {
      setFiltros({ categoria: categoriaURL });
    } else {
      setFiltros((prev) => {
        const { categoria, ...rest } = prev;
        return rest;
      });
    }
  }, [categoriaURL]);

  // 2. Resetear a página 1 si cambia la categoría o la búsqueda
  useEffect(() => {
    setPage(1);
  }, [filtros, busquedaURL]);

  // 3. EFECTO PRINCIPAL: Cargar productos desde el Backend
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);

      const serviceFilters = {
        ...filtros,
        // Usamos la URL para filtrar por título en lugar del input directo
        ...(busquedaURL && { titulo: busquedaURL }),
        ...(filtros.precioMin && { precioMin: filtros.precioMin }),
        ...(filtros.precioMax && { precioMax: filtros.precioMax }),
      };

      try {
        const data = await getProductsSlowly(page, itemsPerPage, serviceFilters);

        setProducts(data.items);
        
        const calculatedPages = Math.ceil(data.total / itemsPerPage);
        setTotalPages(calculatedPages || 0);
        
      } catch (error) {
        console.error("Error fetching paginated products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page, filtros, busquedaURL]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading && products.length === 0) {
    return <Loading />;
  }

  return (
    <div className="products-page-wrapper">
      <div className="home-container">
        <aside className="sidebar-wrapper">
          <Filter
            productos={products} 
            onFilterChange={setFiltros}
            categoriaInicial={categoriaURL || ""}
          />
        </aside>

        <main className="main-content">
          <h1 className="carousel-title">
            {busquedaURL
              ? `Resultados para "${busquedaURL}"`
              : "¡Nuestras sugerencias especiales!"}
          </h1>

          {loading ? (
             <Loading /> 
          ) : (
            <>
              <ProductCarousel productos={products} />

              {products.length === 0 && (
                <p className="no-products-message">
                  No se encontraron productos para tu búsqueda.
                </p>
              )}

              {products.length > 0 && (
                <CustomPagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductsPage;