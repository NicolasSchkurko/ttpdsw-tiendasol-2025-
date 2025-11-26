import { useEffect, useState } from "react";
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

export default function Pedidos({
  usuario,
  modoVendedor = false,
  filtroEstado = "",
}) {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [detalles, setDetalles] = useState({});

  const [mensajeError, setMensajeError] = useState("");
  
  useEffect(() => {
    if (usuario?.id) {
      cargarPedidos();
    }
  }, [usuario, modoVendedor]);

  const cargarPedidos = () => {
    setLoading(true);
    const fetchPedidos = modoVendedor
      ? buscarPedidosDeVendedor
      : buscarPedidosDeUsuario;

    fetchPedidos(usuario.id)
      .then((data) => {
        setPedidos(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  const cargarDetalle = async (idPedido) => {
    if (!detalles[idPedido]) {
      try {
        const detalle = await getPedidoById(idPedido);
        setDetalles((prev) => ({ ...prev, [idPedido]: detalle }));
      } catch (error) {
        console.error("Error cargando detalle", error);
      }
    }
  };

  const cambiarEstadoPedido = async (idPedido, accion, usuarioId) => {
    try {
      await actualizarEstadoPedido(idPedido, accion, usuarioId);
      cargarPedidos();
    } catch (error) {
      console.error(`Error al cambiar estado del pedido ${idPedido}:`, error);

      const mensajeBack = error.response?.data?.message || error.message;
      if (mensajeBack && mensajeBack.includes("No puede ser cambiado")) {
        setMensajeError(
          "El estado actual del pedido no permite realizar esta acción (posiblemente ya fue modificado). Se actualizará la lista."
        );
        cargarPedidos();
      } else {
        setMensajeError("No se pudo actualizar el estado del pedido.");
      }
    }
  };

  const pedidosFiltrados = filtroEstado
    ? pedidos.filter(
      (p) => p.estadoPedido.toLowerCase() === filtroEstado.toLowerCase()
    )
    : pedidos;

  if (loading) {
    return (
      <Container className="pedido-spinner">
        <Spinner animation="border" variant="primary" />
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
              <div className="pedido-tabla">
                <div className="pedido-tabla-row">
                  <div className="pedido-tabla-cell">
                    <strong>Pedido #{pedido.id}</strong>
                  </div>
                  <div className="pedido-tabla-cell">
                    Fecha: {new Date(pedido.fechaCreacion).toLocaleDateString()}
                  </div>
                  <div
                    className={`pedido-tabla-cell estado-${pedido.estadoPedido.toLowerCase().replace(" ", "_")}`}
                  >
                    Estado: {pedido.estadoPedido}
                  </div>
                </div>
                <div className="pedido-tabla-row vertical">
                  <div className="pedido-tabla-cell">
                    Vendedor: {pedido.vendedorId}
                  </div>
                  <div className="pedido-tabla-cell">
                    Productos: {pedido.itemsPedidos?.length || "—"}
                  </div>
                  <div className="pedido-tabla-cell">Total: ${pedido.total}</div>
                  <div className="pedido-tabla-cell">
                    Moneda: {pedido.moneda}
                  </div>
                </div>

                {modoVendedor && (
                  <div className="acciones-pedido-header">
                    {pedido.estadoPedido === "PENDIENTE" && (
                      <>
                        <button
                          className="btn-accion btn-warning"
                          onClick={(e) => {
                            e.stopPropagation();
                            cambiarEstadoPedido(pedido.id, "aceptar", usuario.id);
                          }}
                        >
                          Marcar como En proceso
                        </button>
                        <button
                          className="btn-accion btn-danger"
                          onClick={(e) => {
                            e.stopPropagation();
                            cambiarEstadoPedido(pedido.id, "cancelar", usuario.id);
                          }}
                        >
                          Cancelar
                        </button>
                      </>
                    )}
                    {pedido.estadoPedido === "EN_PROCESO" && (
                      <>
                        <button
                          className="btn-accion btn-primary"
                          onClick={(e) => {
                            e.stopPropagation();
                            cambiarEstadoPedido(pedido.id, "enviar", usuario.id);
                          }}
                        >
                          Marcar como Enviado
                        </button>
                        <button
                          className="btn-accion btn-danger"
                          onClick={(e) => {
                            e.stopPropagation();
                            cambiarEstadoPedido(pedido.id, "cancelar", usuario.id);
                          }}
                        >
                          Cancelar
                        </button>
                      </>
                    )}
                  </div>
                )}
                {!modoVendedor && (
                  <div className="acciones-pedido-header">
                    {pedido.estadoPedido === "PENDIENTE" && (
                      <button
                        className="btn-accion btn-danger"
                        onClick={(e) => {
                          e.stopPropagation();
                          cambiarEstadoPedido(pedido.id, "cancelar", usuario.id);
                        }}
                      >
                        Cancelar
                      </button>
                    )}
                    {pedido.estadoPedido === "ENVIADO" && (
                      <button
                        className="btn-accion btn-success"
                        onClick={(e) => {
                          e.stopPropagation();
                          cambiarEstadoPedido(pedido.id, "confirmar", usuario.id);
                        }}
                      >
                        Confirmar recepción
                      </button>
                    )}
                  </div>
                )}
              </div>
            </Accordion.Header>

            <Accordion.Body>
              {detalles[pedido.id] ? (
                <div className="pedido-productos">
                  {detalles[pedido.id].itemsPedidos.map((item, i) => (
                    <div key={i} className="pedido-producto-item">
                      <div>
                        <strong>Producto:</strong> {item.productoId}
                      </div>
                      <div> Cantidad: {item.cantidad}</div>
                      <div> Precio/u: ${item.precioUnitario}</div>
                      <div> Precio/t: ${item.precioTotal}</div>
                    </div>
                  ))}
                </div>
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