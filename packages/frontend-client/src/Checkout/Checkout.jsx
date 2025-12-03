import "./Checkout.css";
import { useState, useEffect } from "react";
import Entrega from "../Entrega/Entrega";
import { useUser } from "../Context/UserContext";
import { useCarrito } from "../Context/CarritoContext";
import { getProductsSlowly } from "../Service/ProductosService";
import Loading from "../Components/Loading/Loading";
// 1. IMPORTAR ERRORMODAL (Reemplaza a WarningAlert)
import ErrorModal from "../Components/Modals/ErrorModal";

export default function Checkout() {
  const [mensajeAlerta, setMensajeAlerta] = useState("");
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [loading, setLoading] = useState(true);
  const [productos, setProductos] = useState([]);
  const [mostrarEntrega, setMostrarEntrega] = useState(false);

  const { carrito, actualizarNuevoCarrito, limpiarCarrito } = useCarrito();
  const { usuario } = useUser();

  useEffect(() => {
    const cargarProductos = async () => {
      const prods = await getProductsSlowly();
      // Aseguramos que prods.items exista, si no usamos prods (depende de tu API)
      setProductos(prods.items || prods); 
      setLoading(false);
    };
    cargarProductos();
  }, []);

  const getProductoPorId = (id) => {
    return productos.find((p) => parseInt(p.id) === parseInt(id));
  };

  const eliminarProducto = (idProducto) => {
    const nuevoCarrito = carrito.filter((p) => p.id !== idProducto);
    actualizarNuevoCarrito(nuevoCarrito);
    if (nuevoCarrito.length === 0) {
      setMostrarEntrega(false);
    }
  };

  const handleLimpiarCarrito = () => {
    limpiarCarrito();
    setMostrarEntrega(false);
  };

  const handleConfirmar = () => {
    // 2. VALIDACIÓN: CARRITO VACÍO
    if (carrito.length === 0) {
      setMensajeAlerta("Tu carrito está vacío.");
      setMostrarAlerta(true);
      return;
    }

    // 3. VALIDACIÓN: USUARIO NO LOGUEADO (NUEVO)
    if (!usuario) {
      setMensajeAlerta("Para confirmar tu pedido, necesitas iniciar sesión o crear una cuenta.");
      setMostrarAlerta(true);
      return;
    }

    setMostrarEntrega(true);
  };

  const aumentarCantidad = (idProducto) => {
    const item = carrito.find((p) => p.id === idProducto);
    if (!item) return;

    const producto = getProductoPorId(idProducto);
    if (!producto) return;

    if (item.cantidad >= producto.stock) {
      setMensajeAlerta(`No hay más stock disponible de ${item.name}`);
      setMostrarAlerta(true);
      return; 
    }

    const nuevoCarrito = carrito.map((p) =>
      p.id === idProducto
        ? { ...p, cantidad: p.cantidad + 1 }
        : p
    );

    actualizarNuevoCarrito(nuevoCarrito);
  };

  const disminuirCantidad = (idProducto) => {
    const producto = carrito.find((p) => p.id === idProducto);
    if (!producto) return;

    if (producto.cantidad === 1) {
      eliminarProducto(idProducto);
    } else {
      const nuevoCarrito = carrito.map((p) => {
        if (p.id === idProducto) {
          return { ...p, cantidad: p.cantidad - 1 };
        }
        return p;
      });
      actualizarNuevoCarrito(nuevoCarrito);
    }
  };

  const contarTotalAPagar = () => {
    return carrito.reduce((total, p) => total + p.precio * p.cantidad, 0);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="checkout-container" lang="es">
      <h1>Tu carrito de compras{usuario ? `, ${usuario.nombre}` : ""}</h1>
      
      {/* 4. MODAL DE ERROR (Sustituye a WarningAlert) */}
      {mostrarAlerta && (
        <ErrorModal
          message={mensajeAlerta}
          onClose={() => setMostrarAlerta(false)}
        />
      )}

      <table className="checkout-table">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Subtotal</th>
            <th>Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {carrito.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>${p.precio}</td>
              <td>
                <div className="quantity-control">
                  <button
                    aria-label={`Disminuir cantidad de ${p.name}`}
                    className="quantity-button"
                    onClick={() => disminuirCantidad(p.id)}
                  >
                    -
                  </button>
                  <span className="quantity-value">{p.cantidad}</span>
                  <button
                    aria-label={`Aumentar cantidad de ${p.name}`}
                    className="quantity-button"
                    onClick={() => aumentarCantidad(p.id)}
                  >
                    +
                  </button>
                </div>
              </td>
              <td>${p.precio * p.cantidad}</td>
              <td>
                <button
                  aria-label={`Eliminar ${p.name} del carrito`}
                  className="delete-small"
                  onClick={() => eliminarProducto(p.id)}
                >
                  -
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="checkout-total-row">
            <td colSpan="3" style={{ textAlign: "left", fontWeight: "bold" }}>
              Total:
            </td>
            <td colSpan="2" style={{ textAlign: "center", fontWeight: "bold" }}>
              ${contarTotalAPagar()}
            </td>
          </tr>
        </tfoot>
      </table>

      <div className="checkout-buttons">
        <button
          aria-label="Vaciar el contenido del carrito"
          onClick={handleLimpiarCarrito}
          className="generic-button delete"
        >
          Vaciar carrito
        </button>
        <button
          aria-label="Confirmar el pedido y proceder a la entrega"
          onClick={handleConfirmar}
          className="generic-button clear"
        >
          Confirmar pedido
        </button>
      </div>

      {mostrarEntrega && (
        <div className="entrega-section">
          <Entrega
            carrito={carrito}
            usuario={usuario}
            limpiarCarrito={limpiarCarrito}
          />
        </div>
      )}
    </div>
  );
}