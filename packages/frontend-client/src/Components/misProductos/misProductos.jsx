import { useEffect, useState, useCallback } from "react";
import ProductCreator from "../ProductCreator/ProductCreator";
import { useNavigate } from "react-router-dom";
import CardProductVendedor from "../Cards/CardProductVendedor/CardProductVendedor";
import Paginacion from "../Pagination/Paginacion";
import { getProductosPorVendedor, updateProducto, deleteProducto } from "../../Service/ProductosService";
import { useUser } from "../../Context/UserContext";
import "./misProductos.css";
import Loading from "../Loading/Loading";

function MisProductos() {
  const navigate = useNavigate();
  const { usuario } = useUser();
  
  // Estados de datos
  const [productos, setProductos] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0); // Nuevo estado
  const productosPorPagina = 8;
  
  const [loading, setLoading] = useState(true);
  const [showCreator, setShowCreator] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  // Función reutilizable para cargar productos
  const fetchMisProductos = useCallback(async () => {
    if (!usuario || !usuario.id) return;
    
    setLoading(true);
    try {
      // Llamamos al servicio con paginación
      const data = await getProductosPorVendedor(usuario.id, pagina, productosPorPagina);
      
      setProductos(data.items);
      
      // Calculamos total de páginas basado en el total que devuelve el back
      const calculatedPages = Math.ceil(data.total / productosPorPagina);
      setTotalPaginas(calculatedPages || 0);

    } catch (error) {
      console.error("Error cargando mis productos:", error);
    } finally {
      setLoading(false);
    }
  }, [usuario, pagina]);

  // Efecto principal: Cargar cuando cambia usuario o página
  useEffect(() => {
    fetchMisProductos();
  }, [fetchMisProductos]);

  const handleDeleteProducto = async (id) => {
    try {
      await deleteProducto(id);
      setSuccessMsg("¡Producto eliminado con éxito!");
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2500);
      
      // Recargamos la página actual
      fetchMisProductos();
    } catch (err) {
      console.error('No se pudo eliminar el producto.', err);
    }
  };

  const handleUpdateProducto = async (productoEditado) => {
    try {
      await updateProducto(productoEditado.id, {
        precioUnitario: productoEditado.precio,
        stock: productoEditado.stock
      });
      
      setSuccessMsg("¡Producto actualizado con éxito!");
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2500);
      
      // Recargamos la página actual para reflejar cambios
      fetchMisProductos();
    } catch (err) {
      console.error('No se pudo actualizar el producto.', err);
    }
  };

  const handleProductoCreado = () => {
    setShowCreator(false);
    setSuccessMsg("¡Publicación creada con éxito!");
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2500);
    
    // Al crear, es buena práctica volver a la pagina 1 o recargar la actual
    if (pagina === 1) {
        fetchMisProductos();
    } else {
        setPagina(1); // Esto disparará el useEffect
    }
  };

  // NOTA: Ya no hacemos .slice() aquí porque el backend ya nos da los 8 productos de esta página
  
  return (
    <div className="mis-productos-container">
      <h2 className="mis-productos-title">Mis Publicaciones</h2>
      
      {loading && productos.length === 0 ? (
        <div className="mis-productos-list">
          <Loading />
        </div>
      ) : (
        <>
          <div className={productos.length === 0 ? "mis-productos-empty-container" : "mis-productos-list"}>
            {productos.length === 0 ? (
              <p className="mis-productos-empty">No tenés publicaciones.</p>
            ) : (
              // Mapeamos directamente 'productos' (ya vienen paginados)
              productos.map((producto) => (
                <CardProductVendedor
                  key={producto.id}
                  item={producto}
                  onUpdate={handleUpdateProducto}
                  onDelete={handleDeleteProducto}
                />
              ))
            )}
          </div>
          
          {productos.length > 0 && (
            <Paginacion
              currentPage={pagina}
              totalPages={totalPaginas}
              onPageChange={p => setPagina(Math.max(1, p))}
            />
          )}

          {showCreator && (
            <div className="mis-productos-modal-overlay">
              <div className="mis-productos-modal">
                <button
                  className="mis-productos-modal-close"
                  onClick={() => setShowCreator(false)}
                >
                  &times;
                </button>
                <ProductCreator onCreado={handleProductoCreado} />
              </div>
            </div>
          )}
        </>
      )}

      {showSuccess && (
        <div className="mis-productos-toast-exito">
          {successMsg}
        </div>
      )}
    </div>
  );
}

export default MisProductos;