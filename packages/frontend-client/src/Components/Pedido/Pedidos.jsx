import { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Accordion from 'react-bootstrap/Accordion';
import ListGroup from 'react-bootstrap/ListGroup';
import Spinner from 'react-bootstrap/Spinner';
import { buscarPedidosDeUsuario } from '../../Service/PedidosService';

export default function Pedidos({ usuario }) {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (usuario?.id) {
      buscarPedidosDeUsuario(usuario.id).then((data) => {
        setPedidos(data);
        setLoading(false);
      });
    }
  }, [usuario]);

  if (loading) {
    return (
      <Container className="text-center py-5" aria-busy="true" aria-label="Cargando pedidos">
        <Spinner animation="border" variant="primary" />
        <p className="text-muted mt-3">Cargando pedidos...</p>
      </Container>
    );
  }

  if (!pedidos.length) {
    return (
      <Container className="text-center py-4" aria-label="Sin pedidos registrados">
        <p className="text-muted">No hay pedidos registrados aún.</p>
      </Container>
    );
  }

  return (
    <Container className="py-3 " aria-label="Lista de pedidos del usuario">
      <Accordion alwaysOpen>
        {pedidos.map((pedido, index) => (
          <Accordion.Item
            eventKey={String(index)}
            key={pedido.id}
            aria-label={`Pedido número ${pedido.id}`}
          >
            <Accordion.Header>
              🧾 Pedido #{pedido.id} — {new Date(pedido.fechaCreacion?.$date || pedido.fechaCreacion).toLocaleDateString()} — {pedido.estadoPedido}
            </Accordion.Header>
            <Accordion.Body>
              <h6 className="fw-bold mt-2 mb-2">🛒 Productos</h6>
              <ListGroup variant="flush" className="mb-3">
                {pedido.itemsPedidos.map((item, i) => (
                  <ListGroup.Item
                    key={i}
                    aria-label={`Producto ${item.producto.titulo}, cantidad ${item.cantidad}`}
                  >
                    <div><strong>Producto:</strong> {item.producto.titulo}</div>
                    <div><strong>Precio:</strong> ${item.precioUnitario}</div>
                    <div><strong>Cantidad:</strong> {item.cantidad}</div>
                  </ListGroup.Item>
                ))}
              </ListGroup>

              <h6 className="fw-bold mt-3 mb-2" aria-label="Detalles del vendedor">👨‍💼 Detalles del vendedor</h6>
              {pedido.itemsPedidos.length > 0 && (
                <div aria-label={`Vendedor ${pedido.itemsPedidos[0].producto.vendedor.nombre}`}>
                  <div><strong>Vendedor:</strong> {pedido.itemsPedidos[0].producto.vendedor.nombre}</div>
                  <div><strong>Email:</strong> {pedido.itemsPedidos[0].producto.vendedor.email}</div>
                  <div><strong>Teléfono:</strong> {pedido.itemsPedidos[0].producto.vendedor.telefono}</div>
                </div>
              )}

              <hr />
              <div><strong>Total:</strong> ${pedido.total} {pedido.moneda}</div>
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
    </Container>
  );
}
