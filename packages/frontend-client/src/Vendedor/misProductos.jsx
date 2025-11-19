import { useEffect, useState } from "react";
import ProductCreator from "../Components/ProductCreator/ProductCreator";
import { useNavigate } from "react-router-dom";
import CardProductVendedor from "../Components/Cards/CardProductVendedor/CardProductVendedor";
import Paginacion from "../Components/Pagination/Paginacion";
import { getProductosPorVendedor } from "../Service/ProductosService";
import { updateProducto } from "../Service/ProductosService";
import { deleteProducto } from "../Service/ProductosService";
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
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  // Elimina producto en la DB y refresca la lista
  const handleDeleteProducto = async (id) => {
    try {
      await deleteProducto(id);
      if (usuario && usuario.id) {
        const nuevos = await getProductosPorVendedor(usuario.id);
        setProductos(nuevos);
      }
      setSuccessMsg("¡Producto eliminado con éxito!");
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2500);
    } catch (err) {
      console.error('No se pudo eliminar el producto.', err);
    }
  };
  // Actualiza producto en la DB y refresca la lista
  const handleUpdateProducto = async (productoEditado) => {
    try {
      await updateProducto(productoEditado.id, {
        precioUnitario: productoEditado.precio,
        stock: productoEditado.stock
      });
      // Refresca la lista
      if (usuario && usuario.id) {
        const nuevos = await getProductosPorVendedor(usuario.id);
        setProductos(nuevos);
      }
      setSuccessMsg("¡Producto actualizado con éxito!");
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2500);
    } catch (err) {
      console.error('No se pudo actualizar el producto.', err);
    }
  };

  // Mostrar mensaje superpuesto y cerrar modal
  const handleProductoCreado = () => {
    setShowCreator(false);
    setSuccessMsg("¡Publicación creada con éxito!");
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2500);
    // Opcional: refrescar productos
    if (usuario && usuario.id) {
      getProductosPorVendedor(usuario.id).then(setProductos);
    }
  };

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
      <h2 className="mis-productos-title">Mis Publicaciones</h2>
      {loading ? (
        <div className="mis-productos-list">
          <Loading />
        </div>
      ) : (
        <>
          <div className={productos.length === 0 ? "mis-productos-empty-container" : "mis-productos-list"}>
            {productos.length === 0 ? (
              <p className="mis-productos-empty">No tenés publicaciones.</p>
            ) : (
              productosPagina.map((producto) => (
                <CardProductVendedor
                  key={producto.id}
                  item={producto}
                  onUpdate={handleUpdateProducto}
                  onDelete={handleDeleteProducto}
                />
              ))
            )}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '2rem 0 1.5rem 0' }}>
            <button
              className="mis-productos-nuevo-btn"
              onClick={() => setShowCreator(true)}
            >
              Crear nueva publicación
            </button>
          </div>
          <Paginacion
            currentPage={pagina}
            totalPages={totalPaginas}
            onPageChange={p => setPagina(Math.max(1, p))}
          />
          {showCreator && (
            <div className="mis-productos-modal-overlay">
              <div className="mis-productos-modal">
                <button className="mis-productos-modal-close" onClick={() => setShowCreator(false)}>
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