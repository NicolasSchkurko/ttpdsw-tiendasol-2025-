import "./ProductsPage.css";
import ProductCarousel from "../Components/ProductCarousel/ProductCarousel";
import { useEffect, useState } from "react"; 
import { useSearchParams } from "react-router-dom";
import { getProductsSlowly } from "../Service/ProductosService";
import Loading from "../Components/Loading/Loading";
import Filter from "../Components/Filters/Filter";
import CustomPagination from "../Components/Pagination/Paginacion";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const itemsPerPage = 8;

  const [searchParams] = useSearchParams();
  const categoriaURL = searchParams.get("categoria");
  const busquedaURL = searchParams.get("search"); 


  const [filtros, setFiltros] = useState({
    categoria: categoriaURL || undefined
  });

  useEffect(() => {
    if (categoriaURL) {
      setFiltros({ categoria: categoriaURL });
    } else {
      setFiltros((prev) => {
        const { categoria, ...rest } = prev;
        return rest;
      });
    }
    setPage(1); 
  }, [categoriaURL]);

  useEffect(() => {
    if (busquedaURL) setPage(1);
  }, [busquedaURL]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      
      const serviceFilters = {
        ...filtros,
        ...(busquedaURL && { titulo: busquedaURL })
      };

      try {
        const data = await getProductsSlowly(page, itemsPerPage, serviceFilters);
        
        if (data && Array.isArray(data.items)) {
          setProducts(data.items);
          setTotalPages(Math.ceil(data.total / itemsPerPage) || 0);
        } else {
          setProducts([]);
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

  return (
    <div className="products-page-wrapper">
      <div className="home-container">
        <aside className="sidebar-wrapper">
          <Filter
            onFilterChange={setFiltros}
            categoriaInicial={categoriaURL || ""}
          />
        </aside>

        <main className="main-content">
          <h1 className="carousel-title">
            {busquedaURL 
              ? `Resultados para "${busquedaURL}"`
              : filtros.categoria 
                ? `Categoría: ${filtros.categoria}`
                : "Nuestros Productos"}
          </h1>

          {loading ? (
             <Loading /> 
          ) : (
            <>
              <ProductCarousel productos={products} />

              {products.length === 0 && (
                <p className="no-products-message">
                  No se encontraron productos.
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