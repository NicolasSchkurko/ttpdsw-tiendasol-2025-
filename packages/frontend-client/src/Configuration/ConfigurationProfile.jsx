import Container from 'react-bootstrap/Container';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Image from 'react-bootstrap/Image';
import { useUser } from '../Context/UserContext';
import UserCard from '../Components/Cards/UserCard/UserCard';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import Pedidos from '../Components/Pedido/Pedidos';
import ProductCreator from '../Components/ProductCreator/ProductCreator';

export default function ConfigurationProfile() {
  const { usuario } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (usuario === null) {
      navigate('/login');
    }
  }, [usuario, navigate]);

  if (!usuario) {
    return (
      <Container
        className="d-flex justify-content-center align-items-center"
        style={{ height: '60vh' }}
      >
        <div className="text-center">
          <Spinner animation="border" variant="primary" className="mb-3" />
          <p className="text-muted">Redirigiendo al login...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <div className="text-center mb-4">
        <Image
          src="images/DefaultUserIcon.png"
          roundedCircle
          style={{
            width: '8rem',
            height: '8rem',
            objectFit: 'cover',
            border: '5px solid #007bff',
          }}
          className="mb-3 shadow-sm"
        />
        <h4 className="fw-bold">{usuario.nombre}</h4>
        <p className="text-muted" style={{ marginTop: '-5px' }}>
          Rol: {usuario.rol}
        </p>
      </div>

      <Container
        className="p-4 rounded"
        style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
        }}
      >
        <Tabs defaultActiveKey="pedido" id="fill-tab" className="mb-3" fill>
          <Tab
            eventKey="pedido"
            title="Estado de pedidos"
            style={{
              backgroundColor: 'white',
              borderRadius: '10px',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.12)',
            }}
          >
            <Pedidos usuario={usuario} />
          </Tab>

          <Tab
            eventKey="profile"
            title="Perfil"
            style={{ backgroundColor: 'white', borderRadius: '10px' }}
          >
            <UserCard />
          </Tab>

          {/* 🔹 Solo visible para vendedores o admin */}
          {(usuario.rol === 'vendedor' || usuario.rol === 'admin') && (
            <Tab
              eventKey="productCreation"
              title="Crear nuevo producto"
              style={{ backgroundColor: 'white', borderRadius: '10px' }}
            >
              <ProductCreator />
            </Tab>
          )}
        </Tabs>
      </Container>
    </Container>
  );
}
