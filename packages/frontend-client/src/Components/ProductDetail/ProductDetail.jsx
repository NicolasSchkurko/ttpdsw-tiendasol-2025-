import "./ProductDetail.css";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Loading from "../Loading/Loading";
import { useCarrito } from "../../Context/CarritoContext";
import { getProductById } from "../../Service/ProductosService";
import ErrorLoading from "../ErrorLoading/ErrorLoading";

import ErrorModal from "../Modals/ErrorModal";
import Carousel from "react-bootstrap/Carousel";
import { SlControlPlay } from "react-icons/sl";
import SuccessOrderModal from "../Modals/SuccessOrderModal"; 

import { useUser } from "../../Context/UserContext";

const productoACarrito = (product, cantidad) => ({ ...product, cantidad });

export default function ProductDetail() {
  const { usuario } = useUser();
  const [mostrarAdvertencia, setMostrarAdvertencia] = useState(false);
  const { carrito, actualizarCarrito } = useCarrito();
  const { id } = useParams();

  const [cantidad, setCantidad] = useState(1);
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [mensajeError, setMensajeError] = useState("");
  const [mensajeExito, setMensajeExito] = useState(""); 

  const [mostrarMas, setMostrarMas] = useState(false);

  useEffect(() => {
    const cargarProductos = async () => {
      setLoading(true);
      try {
        const productData = await getProductById(id);
        setProducto(productData);
      } catch (error) {
        console.error("Error al cargar producto", error);
      } finally {
        setLoading(false);
      }
    };

    cargarProductos();
    setCantidad(1);
  }, [id]);

  if (loading) return <Loading />;

  if (!producto)
    return (
      <div className="product-detail-container-error">
        <ErrorLoading
          errorMessage={"Ups... Parece que el producto buscado no existe."}
        />
      </div>
    );

  const aumentarCantidad = () => {
    if (cantidad < producto.stock) setCantidad(cantidad + 1);
  };

  const disminuirCantidad = () => {
    if (cantidad > 1) setCantidad(cantidad - 1);
  };

  const agregarACarrito = () => {
    // 1. VALIDACIÓN DE VENDEDOR (Solo si está logueado)
    if (usuario && usuario.id === producto.vendedorId) {
      setMensajeError("No puedes agregar a tu carrito un producto que vendes tú mismo.");
      setMostrarAdvertencia(true);
      return;
    }
    
    // 2. VALIDACIÓN DE PRODUCTO YA EN CARRITO
    const productoYaEnCarrito = carrito.some((item) => item.id === producto.id);

    if (productoYaEnCarrito) {
      setMensajeError(`El producto "${producto.name}" ya está en el carrito.`);
      setMostrarAdvertencia(true);
      return;
    }

    // 3. AGREGAR AL CARRITO (Lógica del mensaje)
    if (cantidad > 0) {
      actualizarCarrito(productoACarrito(producto, cantidad));
      
      // --- LÓGICA DEL MENSAJE DINÁMICO ---
      let mensajeFinal = `¡"${producto.name}" se agregó al carrito!`;
      
      if (!usuario) {
        // Si NO está logueado, le avisamos
        mensajeFinal = `¡Agregado! (Deberás iniciar sesión para finalizar la compra)`;
      }
      
      setMensajeExito(mensajeFinal);
      
      // Tiempo un poco más largo si el mensaje es largo (no logueado)
      const tiempoEspera = !usuario ? 3000 : 1500;

      setTimeout(() => {
        setMensajeExito("");
      }, tiempoEspera);
    }
  };

  const mapeoMonedas = {
    "PESO_ARG": "ARS",
    "DOLAR_USA": "USD",
    "REALES": "BRL",
  };

  const codigoMoneda = mapeoMonedas[producto.moneda] || producto.moneda || "ARS";

  let precioFormateado;
  try {
    precioFormateado = new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: codigoMoneda,
    }).format(producto.precio);
  } catch (error) {
    precioFormateado = `$ ${producto.precio}`;
  }
  const hayStock = producto.disponible && producto.stock > 0;

  return (
  <div>
    {/* Advertencias de error */}
    {mostrarAdvertencia && (
      <ErrorModal
        message={mensajeError}
        onClose={() => setMostrarAdvertencia(false)}
      />
    )}

    {/* Modal de Éxito con mensaje dinámico */}
    {mensajeExito && (
      <SuccessOrderModal
        title={"¡Producto agregado!"}
        message={mensajeExito}
      />
    )}

    <div className="product-detail-wrapper">
      <div className="product-detail-card">
        {/* Columna de imagen */}
        <div className="product-image-column">
          {producto.imagenes && producto.imagenes.length > 1 ? (
            <Carousel
              controls={true}
              indicators={false}
              interval={5000}
              pause="hover"
              fade={false}
              prevIcon={
                <SlControlPlay
                  className="custom-prev-icon"
                  style={{ transform: "rotate(180deg)" }}
                />
              }
              nextIcon={<SlControlPlay className="custom-next-icon" />}
            >
              {producto.imagenes.map((src, idx) => (
                <Carousel.Item key={idx}>
                  <img
                    src={src}
                    alt={`Producto ${producto.name} - imagen ${idx + 1}`}
                    className="d-block w-100 product-detail-image"
                  />
                </Carousel.Item>
              ))}
            </Carousel>
          ) : (
            <img
              src={producto.img}
              alt={`Producto ${producto.name}`}
              className="product-detail-image"
            />
          )}
        </div>

        {/* Columna de información */}
        <div className="product-info-column">
          <h2 className="product-detail-name">{producto.name}</h2>

          <div className="product-meta">
            <p className="product-price">{precioFormateado}</p>

            <div className="product-specs">
              <div className="spec-item">
                <span className="spec-label">Vendedor:</span>
                <span className="spec-value">{producto.vendedor}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Categorías:</span>
                <span className="spec-value">
                  {producto.categorias && producto.categorias.length > 0
                    ? producto.categorias.join(", ")
                    : producto.categoria}
                </span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Stock:</span>
                <span
                  className={`spec-value ${
                    hayStock ? "stock-ok" : "stock-error"
                  }`}
                >
                  {hayStock ? `${producto.stock} unidades` : "Sin Stock"}
                </span>
              </div>
            </div>

            {/* Descripción con mostrar más */}
            <div className="product-description">
              <h3>Descripción</h3>
              <p className={mostrarMas ? "expandido" : ""}>
                {producto.descripcion}
              </p>
              {producto.descripcion.length > 120 && (
                <button
                  className="show-more-btn"
                  onClick={() => setMostrarMas(!mostrarMas)}
                >
                  {mostrarMas ? "Mostrar menos" : "Mostrar más"}
                </button>
              )}
            </div>
          </div>

          {/* Controles de compra */}
          <div className="purchase-controls">
            <div className="quantity-selector">
              <button
                onClick={disminuirCantidad}
                disabled={cantidad <= 1 || !hayStock}
                className="qty-btn"
                aria-label="Disminuir cantidad"
              >
                -
              </button>
              <span className="qty-display">
                {hayStock ? cantidad : 0}
              </span>
              <button
                onClick={aumentarCantidad}
                disabled={cantidad >= producto.stock || !hayStock}
                className="qty-btn"
                aria-label="Aumentar cantidad"
              >
                +
              </button>
            </div>

            <button
              className={`add-to-cart-btn ${!hayStock ? "disabled" : ""}`}
              onClick={agregarACarrito}
              disabled={!hayStock}
              aria-label="Agregar producto al carrito"
            >
              {hayStock ? "Agregar al Carrito" : "No Disponible"}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}