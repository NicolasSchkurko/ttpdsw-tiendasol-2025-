import './Home.css';
import ProductCarousel from "../Components/ProductCarousel/ProductCarousel";
import { useEffect, useState } from "react";
import { getProductsSlowly } from "../Service/ProductosService";
import Loading from '../Components/Loading/Loading';
import ContentCarousel from '../Carousel/ContentCarousel/ContentCarousel';

const Home = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarProductos = async () => {
      const products = await getProductsSlowly();
      console.log("Productos cargados en Home:", products);
      setAllProducts(products);
      setLoading(false);
    };
    cargarProductos();
  }, []);

  if (loading) {
    return <Loading />;
  }

  // Mostrar solo los primeros 4 productos
  const visibleProducts = allProducts.slice(0, 8);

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

        <ProductCarousel productos={visibleProducts} />
      </main>
    </div>
  );
};

export default Home;
