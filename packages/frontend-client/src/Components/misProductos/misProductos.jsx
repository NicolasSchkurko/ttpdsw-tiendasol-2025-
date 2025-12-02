import { useEffect, useState, useCallback } from "react";
import ProductCreator from "../ProductCreator/ProductCreator";
import { useNavigate } from "react-router-dom";
import CardProductVendedor from "../Cards/CardProductVendedor/CardProductVendedor";
import Paginacion from "../Pagination/Paginacion";
import { getProductosPorVendedor, updateProducto, deleteProducto } from "../../Service/ProductosService";
import { useUser } from "../../Context/UserContext";
import "./misProductos.css";
import Loading from "../Loading/Loading";
import SuccessOrderModal from "../Modals/SuccessOrderModal";

function MisProductos() {
  const navigate = useNavigate();
  const { usuario } = useUser();

  const [productos, setProductos] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const productosPorPagina = 8;
  
  const [loading, setLoading] = useState(true);
  const [showCreator, setShowCreator] = useState(false); 
  const [showSuccess, setShowSuccess] = useState(false); 
  const [successMsg, setSuccessMsg] = useState("");

  const fetchMisProductos = useCallback(async () => {
    if (!usuario || !usuario.id) return;
    
    setLoading(true);
    try {
      const data = await getProductosPorVendedor(usuario.id, pagina, productosPorPagina);
      setProductos(data.items);
      const calculatedPages = Math.ceil(data.total / productosPorPagina);
      setTotalPaginas(calculatedPages || 0);
    } catch (error) {
      console.error("Error cargando mis productos:", error);
    } finally {
      setLoading(false);
    }
  }, [usuario, pagina]);

  useEffect(() => {
    fetchMisProductos();
  }, [fetchMisProductos]);

  const handleDeleteProducto = async (id) => {
    try {
      await deleteProducto(id);
      setSuccessMsg("El producto fue eliminado correctamente.");
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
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
      setTimeout(() => setShowSuccess(false), 2000);
      fetchMisProductos();
    } catch (err) {
      console.error('No se pudo actualizar el producto.', err);
    }
  };

  const handleProductoCreado = () => {
    setShowCreator(false); 
    
    setSuccessMsg("Tu publicación ha sido creada exitosamente.");
    setShowSuccess(true);
    
    // Cerrar el modal de exito a los 2 segundos
    setTimeout(() => {
        setShowSuccess(false);
    }, 2000);
    
    if (pagina === 1) {
        fetchMisProductos();
    } else {
        setPagina(1);
    }
  };

  return (
    <div className="mis-productos-container">
      {showSuccess && (
        <SuccessOrderModal 
            title="¡Operación Exitosa!" 
            message={successMsg} 
        />
      )}

      <div className="mis-productos-header">
        <h2 className="mis-productos-title">Mis Publicaciones</h2>
        <button 
          className="btn-crear-producto" 
          onClick={() => setShowCreator(true)}
        >
          + Nueva Publicación
        </button>
      </div>
      
      {loading && productos.length === 0 ? (
        <div className="mis-productos-list">
          <Loading />
        </div>
      ) : (
        <>
          <div className={productos.length === 0 ? "mis-productos-empty-container" : "mis-productos-list"}>
            {productos.length === 0 ? (
              <p className="mis-productos-empty">No tenés publicaciones activas.</p>
            ) : (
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
    </div>
  );
}

export default MisProductos;