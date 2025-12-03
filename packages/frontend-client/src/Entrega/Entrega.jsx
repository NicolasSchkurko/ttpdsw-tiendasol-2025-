import { useState } from "react";
import "./Entrega.css";
import { useNavigate } from "react-router-dom";
import { crearPedido } from "../Service/PedidosService"; 
import AlertError from "../Components/Alerts/ErrorAlert"; 
import SuccessOrderModal from "../Components/Modals/SuccessOrderModal"; 

export default function Entrega({ carrito, usuario, limpiarCarrito }) {
  const [mensajeError, setMensajeError] = useState("");
  const [mensajeSuccess, setMensajeSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); 
  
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

    setIsSubmitting(true);
    setMensajeError("");

    const gruposPorVendedor = carrito.reduce((grupos, producto) => {
      const idVendedor = producto.vendedorId; 
      if (!grupos[idVendedor]) {
        grupos[idVendedor] = [];
      }
      grupos[idVendedor].push(producto);
      return grupos;
    }, {});

    const promesasDePedidos = Object.entries(gruposPorVendedor).map(async ([vendedorId, productosDelGrupo]) => {
      const totalGrupo = productosDelGrupo.reduce(
        (sum, p) => sum + Number(p.precio) * Number(p.cantidad),
        0
      );

      const pedidoDto = {
        compradorId: Number(usuario.id),
        vendedorId: Number(vendedorId),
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

      return crearPedido(pedidoDto);
    });

    try {
      await Promise.all(promesasDePedidos);

      const cantidadPedidos = promesasDePedidos.length;
      
      setMensajeSuccess(
        cantidadPedidos > 1 
          ? `¡Listo! Se generaron ${cantidadPedidos} pedidos correctamente.`
          : "¡Tu pedido fue creado con éxito!"
      );
      
      limpiarCarrito();
      

      setTimeout(() => navigate("/"), 2000); 

    } catch (error) {
      console.error("Error al crear los pedidos:", error);
      setMensajeError(
        error.message || "Ocurrió un error al procesar tu compra. Intentalo nuevamente."
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div className="entrega-container">
      {mensajeSuccess && (
        <SuccessOrderModal title={"¡Pedido creado con exito!"} message={mensajeSuccess} />
      )}

      <h2 className="entrega-title">Datos de Entrega</h2>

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
              disabled={isSubmitting} 
              required={!["piso", "departamento"].includes(campo)}
            />
          </div>
        ))}

        {mensajeError && <AlertError tipoError={mensajeError} />}
        
        <button 
          type="submit" 
          className="entrega-button" 
          disabled={isSubmitting}
          style={{ opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'wait' : 'pointer' }}
        >
          {isSubmitting ? "Procesando pedido..." : "Confirmar Compra"}
        </button>
      </form>
    </div>
  );
}