import { useState } from "react";
import "./Entrega.css";
import { useNavigate } from "react-router-dom";
import { crearPedido } from "../Service/PedidosService"; 
import AlertError from "../Components/Alerts/ErrorAlert"; 
import SuccessAlert from "../Components/Alerts/AlertSuccess";

export default function Entrega({ carrito, usuario, limpiarCarrito }) {
  const [mensajeError, setMensajeError] = useState("");
  const [mensajeExito, setMensajeExito] = useState(""); 
  const [mensajeSuccess, setMensajeSuccess] = useState("");
  const [formData, setFormData] = useState({
    calle: "",
    altura: "",
    piso: "",
    departamento: "",
    codigoPostal: "",
    ciudad: "",
    provincia: "",
    pais: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!usuario || !usuario.id) {
      setMensajeError("Debes iniciar sesión para poder completar la entrega.");
      return;
    }

    // --- PASO 1: AGRUPAR PRODUCTOS POR VENDEDOR ---
    const gruposPorVendedor = carrito.reduce((grupos, producto) => {
      // Usamos el vendedorId que viene desde ProductosService -> Carrito
      const idVendedor = producto.vendedorId; 
      
      if (!grupos[idVendedor]) {
        grupos[idVendedor] = [];
      }
      grupos[idVendedor].push(producto);
      return grupos;
    }, {});

    // --- PASO 2: CREAR UN PEDIDO POR CADA GRUPO ---
    const promesasDePedidos = Object.entries(gruposPorVendedor).map(async ([vendedorId, productosDelGrupo]) => {
      
      // Calculamos el total EXCLUSIVO para este sub-pedido
      const totalGrupo = productosDelGrupo.reduce(
        (sum, p) => sum + Number(p.precio) * Number(p.cantidad),
        0
      );

      // Armamos el objeto DTO para la API
      const pedidoDto = {
        compradorId: Number(usuario.id),
        vendedorId: Number(vendedorId), // Importante para que el vendedor vea SU pedido
        items: productosDelGrupo.map((p) => ({
          productoId: Number(p.id),
          cantidad: Number(p.cantidad),
          precioUnitario: Number(p.precio),
          precioTotal: Number(p.precio) * Number(p.cantidad),
        })),
        total: totalGrupo,
        moneda: "PESO_ARG",
        direccionDeEntrega: {
          calle: formData.calle,
          altura: formData.altura,
          piso: formData.piso || "",
          departamento: formData.departamento || "",
          codigoPostal: formData.codigoPostal,
          ciudad: formData.ciudad,
          provincia: formData.provincia,
          pais: formData.pais,
        },
        estadoPedido: "PENDIENTE",
        fechaCreacion: new Date(),
      };

      // Retornamos la promesa de la llamada a la API
      return crearPedido(pedidoDto);
    });

    try {
      // --- PASO 3: ENVIAR TODOS LOS PEDIDOS JUNTOS ---
      // Esperamos a que se creen TODOS los pedidos
      await Promise.all(promesasDePedidos);

      const cantidadPedidos = promesasDePedidos.length;
      setMensajeSuccess(
        cantidadPedidos > 1 
          ? `¡Éxito! Se han generado ${cantidadPedidos} pedidos.`
          : "Pedido creado correctamente."
      );
      
      limpiarCarrito();
      setTimeout(() => navigate("/"), 2500); // Damos un poco más de tiempo para leer el mensaje

    } catch (error) {
      console.error("Error al crear los pedidos:", error);
      setMensajeError(
        error.message || "Ocurrió un error al procesar tu compra. Intentalo nuevamente."
      );
    }
  };

  return (
    <div className="entrega-container">
      <h2 className="entrega-title">Datos de Entrega</h2>

      {mensajeSuccess && (
        <SuccessAlert
          tipoMensaje={mensajeSuccess}
          onClose={() => setMensajeSuccess("")}
        />
      )}

      <form className="entrega-form" onSubmit={handleSubmit}>
        {[
          "calle",
          "altura",
          "piso",
          "departamento",
          "codigoPostal",
          "ciudad",
          "provincia",
          "pais",
        ].map((campo) => (
          <div className="entrega-group" key={campo}>
            <label htmlFor={campo}>
              {campo.charAt(0).toUpperCase() + campo.slice(1)}:
            </label>
            <input
              type="text"
              id={campo}
              name={campo}
              value={formData[campo]}
              onChange={handleChange}
              required={!["piso", "departamento"].includes(campo)}
            />
          </div>
        ))}


        {mensajeError && <AlertError tipoError={mensajeError} />}
        {mensajeExito && (
          <div style={{
            position: "fixed",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            background: "#4caf50",
            color: "white",
            padding: "12px 24px",
            borderRadius: "8px",
            fontWeight: 600,
            zIndex: 9999,
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
          }}>
            {mensajeExito}
          </div>
        )}

        <button type="submit" className="entrega-button">
          Confirmar Compra
        </button>
      </form>
    </div>
  );
}