import { useEffect, useState } from "react";
import ProductCreator from "../Components/ProductCreator/ProductCreator";
import { useNavigate } from "react-router-dom";
import ProductCard from "../Components/Cards/CardProduct/ProductCard";
import Paginacion from "../Components/Pagination/Paginacion";
import { getProductosPorVendedor } from "../Service/ProductosService";
import { useUser } from "../Context/UserContext";
import "./misProductos.css";
import Loading from "../Components/Loading/Loading";

function MisProductos() {
  const navigate = useNavigate();
  const { usuario } = useUser();
  const [productos, setProductos] = useState([]);
  const [pagina, setPagina] = useState(1);
  const productosPorPagina = 8;
  const [loading, setLoading] = useState(true);
  const [showCreator, setShowCreator] = useState(false);

  useEffect(() => {
    if (usuario && usuario.id) {
      setLoading(true);
      getProductosPorVendedor(usuario.id)
        .then(setProductos)
        .finally(() => setLoading(false));
    } else {
      setLoading(false); // Si no hay usuario, termina el loading
    }
  }, [usuario]);

  // Lógica de paginado
  const totalPaginas = Math.ceil(productos.length / productosPorPagina);
  const productosPagina = productos.slice(
    (pagina - 1) * productosPorPagina,
    pagina * productosPorPagina
  );

  return (
    <div className="mis-productos-container">
      <h2 className="mis-productos-title">Mis productos</h2>
      {loading ? (
        <div className="mis-productos-list">
          <Loading />
        </div>
      ) : productos.length === 0 ? (
        <div className="mis-productos-empty-container">
          <p className="mis-productos-empty">No tenés productos publicados.</p>
          <button
            className="mis-productos-nuevo-btn"
            onClick={() => setShowCreator(true)}
          >
            Crear producto nuevo
          </button>
          {showCreator && (
            <div className="mis-productos-modal-overlay">
              <div className="mis-productos-modal">
                <button className="mis-productos-modal-close" onClick={() => setShowCreator(false)}>
                  &times;
                </button>
                <ProductCreator />
              </div>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="mis-productos-list">
            {productosPagina.map((producto) => (
              <ProductCard key={producto.id} item={producto} />
            ))}
          </div>
          <Paginacion
            paginaActual={pagina}
            totalPaginas={totalPaginas}
            onChange={setPagina}
          />
        </>
      )}
    </div>
  );
}

export default MisProductos;