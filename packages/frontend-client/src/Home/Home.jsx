import "./Home.css";
import ProductCarousel from "../Components/ProductCarousel/ProductCarousel";
import { useEffect, useState } from "react";
import { getProductsSlowly } from "../Service/ProductosService";
import Loading from "../Components/Loading/Loading";
import ContentCarousel from "../Carousel/ContentCarousel/ContentCarousel";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        // Pedimos solo la página 1 con 8 productos al backend
        const data = await getProductsSlowly(1, 8);
        
        // Ahora data tiene la estructura { items: [...], paginacion: ... }
        setProducts(data.items || []);
      } catch (error) {
        console.error("Error al cargar productos en Home:", error);
      } finally {
        setLoading(false);
      }
    };
    cargarProductos();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="home-container">
      <main className="main-content">
        <div className="carousel-wrapper">
          <ContentCarousel />
        </div>

        <h1 className="productos-recomendados">
          ¡Nuestras sugerencias especiales!
        </h1>
        <hr className="linea" />

        <ProductCarousel productos={products} />
      </main>
    </div>
  );
};

export default Home;