import Container from 'react-bootstrap/Container';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Image from 'react-bootstrap/Image';
import { useUser } from '../Context/UserContext';
import UserCard from '../Components/Cards/UserCard/UserCard';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Spinner from 'react-bootstrap/Spinner';

export default function ConfigurationProfile() {
  const { usuario } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (usuario === null) {
      // Redirige al login si no hay usuario
      navigate('/login');
    }
  }, [usuario, navigate]);

  // 🧠 Evita renderizar antes de tener usuario (previene errores)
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
      </div>

      <Tabs defaultActiveKey="profile" id="fill-tab" className="mb-3" fill>
        <Tab eventKey="pedido" title="Estado de pedidos">
          <Container fluid="md" className="text-center py-4">
            <p className="text-muted">No hay pedidos registrados aún.</p>
          </Container>
        </Tab>

        <Tab eventKey="profile" title="Perfil">
          <UserCard />
        </Tab>
      </Tabs>
    </Container>
  );
}
