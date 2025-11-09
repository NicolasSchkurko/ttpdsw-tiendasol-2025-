import { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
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
    <Container className="py-3" aria-label="Lista de pedidos del usuario">
      {pedidos.map((pedido) => (
        <Card
          key={pedido.id}
          className="mb-4 shadow-sm"
          aria-label={`Pedido número de id: ${pedido.id}`}
        >
          <Card.Body>
            <Card.Title className="mb-3" id={`pedido-${pedido.id}-titulo`}>
              🧾 Pedido #{pedido.id}
            </Card.Title>

            <div><strong>Estado del pedido:</strong> {pedido.estadoPedido}</div>
            <div><strong>Fecha de creación:</strong> {new Date(pedido.fechaCreacion.$date).toLocaleDateString()}</div>

            <hr />

            <h6 className="fw-bold mt-3 mb-2" aria-label="Productos del pedido">🛒 Productos</h6>
            <ListGroup variant="flush" className="mb-3" aria-labelledby={`pedido-${pedido.id}-titulo`}>
              {pedido.itemsPedidos.map((item, index) => (
                <ListGroup.Item
                  key={index}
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
          </Card.Body>
        </Card>
      ))}
    </Container>
  );
}
