import "./ProductsPage.css";
import ProductCarousel from "../Components/ProductCarousel/ProductCarousel";
import { useEffect, useState } from "react"; 
import { useSearchParams, useNavigate } from "react-router-dom";
import { getProductsSlowly } from "../Service/ProductosService";
import Loading from "../Components/Loading/Loading";
import Filter from "../Components/Filters/Filter";
import CustomPagination from "../Components/Pagination/Paginacion";

const ProductsPage = ({ appliedFilter }) => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  
  // 1. CAMBIO: 8 PRODUCTOS POR PÁGINA
  const itemsPerPage = 8; 
  
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const categoriaURL = searchParams.get("categoria");
  const busquedaURL = searchParams.get("search"); 

  const [filtros, setFiltros] = useState({});

  // Efecto: Sincronizar Categoría desde URL
  useEffect(() => {
    if (categoriaURL) {
      // Si hay categoría en URL, la imponemos
      setFiltros(prev => ({ 
        ...prev, 
        categoria: categoriaURL 
      }));
    } else {
      // Si NO hay categoría en URL (ej: fuimos a /productos), 
      // quitamos la categoría del estado pero MANTENEMOS precios si existen.
      setFiltros((prev) => {
        const { categoria, ...rest } = prev;
        return rest;
      });
    }
    setPage(1);
  }, [categoriaURL]);

  // Efecto: Sincronizar Búsqueda
  useEffect(() => {
    if(busquedaURL) setPage(1);
  }, [busquedaURL]);

  // Efecto: Cargar Productos (Fetch)
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);

      const serviceFilters = {
        ...filtros,
        ...(busquedaURL ? { titulo: busquedaURL } : {}),
      };

      try {
        const data = await getProductsSlowly(page, itemsPerPage, serviceFilters);

        if (data && Array.isArray(data.items)) {
           setProducts(data.items);
           const calculatedPages = Math.ceil(data.total / itemsPerPage);
           setTotalPages(calculatedPages || 0);
        } else {
           setProducts([]);
           setTotalPages(0);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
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

  // --- FUNCIÓN LIMPIAR TODO (Corregida) ---
  const handleLimpiarTodo = () => {
    // 1. Reseteo visual inmediato
    setLoading(true);
    setProducts([]); 
    
    // 2. Reseteo FUERTE del estado de filtros (Borramos todo)
    setFiltros({}); 
    
    // 3. Limpiamos la URL
    navigate("/productos");
  };

  if (loading && products.length === 0) {
    return <Loading />;
  }

  return (
    <div className="products-page-wrapper">
      <div className="home-container">
        <aside className="sidebar-wrapper">
          <Filter
            onFilterChange={setFiltros}
            categoriaInicial={categoriaURL || ""}
            onClearSearch={handleLimpiarTodo} 
          />
        </aside>

        <main className="main-content">
          <h1 className="carousel-title">
            {busquedaURL
              ? `Resultados para "${busquedaURL}"`
              : filtros.categoria 
                ? `Categoría: ${filtros.categoria}`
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