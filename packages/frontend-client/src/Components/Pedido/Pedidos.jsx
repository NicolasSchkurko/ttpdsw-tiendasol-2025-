import { useEffect, useState, useCallback } from "react";
import Container from "react-bootstrap/Container";
import Accordion from "react-bootstrap/Accordion";
import Spinner from "react-bootstrap/Spinner";
import AlertError from "../../Components/Alerts/ErrorAlert";

import {
  buscarPedidosDeUsuario,
  buscarPedidosDeVendedor,
  getPedidoById,
  actualizarEstadoPedido,
} from "../../Service/PedidosService";

import "./Pedido.css";

export default function Pedidos({ usuario, modoVendedor = false, filtroEstado = "" }) {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [detalles, setDetalles] = useState({});
  const [mensajeError, setMensajeError] = useState("");

  const cargarPedidos = useCallback(() => {
    if (!usuario?.id) return;
    setLoading(true);
    const fetcher = modoVendedor ? buscarPedidosDeVendedor : buscarPedidosDeUsuario;
    fetcher(usuario.id)
      .then(setPedidos)
      .finally(() => setLoading(false));
  }, [usuario, modoVendedor]);

  useEffect(() => {
    cargarPedidos();
  }, [cargarPedidos]);

  const cargarDetalle = async (idPedido) => {
    if (detalles[idPedido]) return;
    const detalle = await getPedidoById(idPedido);
    setDetalles((p) => ({ ...p, [idPedido]: detalle }));
  };

  const cambiarEstadoPedido = async (idPedido, accion) => {
    try {
      await actualizarEstadoPedido(idPedido, accion, usuario.id);
      cargarPedidos();
    } catch (error) {
      const mensajeBack = error.response?.data?.message;
      if (mensajeBack?.includes("No puede ser cambiado")) {
        setMensajeError("El estado actual del pedido no permite realizar esta acción.");
        cargarPedidos();
      } else setMensajeError("No se pudo actualizar el estado del pedido.");
    }
  };

  const pedidosFiltrados = filtroEstado
    ? pedidos.filter((p) => p.estadoPedido.toLowerCase() === filtroEstado.toLowerCase())
    : pedidos;

  if (loading) {
    return (
      <Container className="pedido-spinner">
        <Spinner animation="border" />
        <p className="text-muted mt-3">Cargando pedidos...</p>
      </Container>
    );
  }

  if (!pedidosFiltrados.length) {
    return (
      <Container className="pedido-vacio">
        <p>No hay pedidos con estado "{filtroEstado}"</p>
      </Container>
    );
  }

  return (
    <Container className="pedidos-container">
      {mensajeError && (
        <AlertError tipoMensaje={mensajeError} onClose={() => setMensajeError("")} />
      )}

      <Accordion alwaysOpen>
        {pedidosFiltrados.map((pedido, index) => (
          <Accordion.Item
            eventKey={String(index)}
            key={pedido.id}
            onClick={() => cargarDetalle(pedido.id)}
          >
            <Accordion.Header>
              <PedidoHeader
                pedido={pedido}
                modoVendedor={modoVendedor}
                onAccion={cambiarEstadoPedido}
                usuario={usuario}
              />
            </Accordion.Header>

            <Accordion.Body>
              {detalles[pedido.id] ? (
                <PedidoDetalle detalle={detalles[pedido.id]} />
              ) : (
                <div className="pedido-cargando">Cargando detalles...</div>
              )}
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
    </Container>
  );
}

function PedidoHeader({ pedido, modoVendedor, onAccion, usuario }) {
  const estado = pedido.estadoPedido;

  return (
    <div className="pedido-header-card">
      <div className="ph-left">
        <h5 className="ph-id">Pedido #{pedido.id}</h5>
        <p className="ph-date">{new Date(pedido.fechaCreacion).toLocaleDateString()}</p>
        <span className={`ph-badge estado-${estado.toLowerCase().replace(" ", "_")}`}>
          {estado}
        </span>
      </div>

      <div className="ph-info">
        <p><strong>{pedido.itemsPedidos?.length ?? 0}</strong> productos</p>
        <p>Total: <strong>${pedido.total}</strong></p>
        <p>{pedido.moneda}</p>
        <p>Vendedor: {pedido.vendedorId}</p>
      </div>

      <div className="ph-actions">
        <AccionesPedido
          estado={estado}
          modoVendedor={modoVendedor}
          onAccion={onAccion}
          pedidoId={pedido.id}
          usuarioId={usuario.id}
        />
      </div>
    </div>
  );
}

function AccionesPedido({ estado, modoVendedor, onAccion, pedidoId, usuarioId }) {
  const b = (label, accion, clase) => (
    <button
      className={`btn-accion ${clase}`}
      onClick={(e) => {
        e.stopPropagation();
        onAccion(pedidoId, accion, usuarioId);
      }}
    >
      {label}
    </button>
  );

  if (modoVendedor) {
    if (estado === "PENDIENTE")
      return (
        <>
          {b("En proceso", "aceptar", "btn-warning")}
          {b("Cancelar", "cancelar", "btn-danger")}
        </>
      );

    if (estado === "EN_PROCESO")
      return (
        <>
          {b("Enviar", "enviar", "btn-primary")}
          {b("Cancelar", "cancelar", "btn-danger")}
        </>
      );
  }

  if (!modoVendedor) {
    if (estado === "PENDIENTE") return b("Cancelar", "cancelar", "btn-danger");
    if (estado === "ENVIADO") return b("Confirmar", "confirmar", "btn-success");
  }

  return null;
}

function PedidoDetalle({ detalle }) {
  return (
    <div className="pedido-detalle">
      {detalle.itemsPedidos.map((item, i) => (
        <div key={i} className="detalle-card">
          <div className="detalle-item">
            <span className="dt-titulo">Producto id: {item.productoId}</span>
            <span>Cantidad: {item.cantidad}</span>
            <span>Precio/u: ${item.precioUnitario}</span>
            <span>Total: ${item.precioTotal}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
