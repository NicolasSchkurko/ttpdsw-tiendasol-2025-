import Container from "react-bootstrap/Container";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import Image from "react-bootstrap/Image";
import Spinner from "react-bootstrap/Spinner";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../Context/UserContext";
import UserCard from "../Components/Cards/UserCard/UserCard";
import Pedidos from "../Components/Pedido/Pedidos";

export default function ConfigurationProfile() {
  const { usuario } = useUser();
  const navigate = useNavigate();

  // Protección de ruta: Si no hay usuario, volver al Home
  useEffect(() => {
    if (!usuario) {
      navigate("/");
    }
  }, [usuario, navigate]);

  if (!usuario) {
    return (
      <Container
        className="d-flex justify-content-center align-items-center"
        style={{ height: "60vh" }}
      >
        <div className="text-center">
          <Spinner animation="border" variant="primary" className="mb-3" />
          <p className="text-muted">Cargando perfil...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <div className="text-center mb-4">
        <Image
          src="/images/Icons/DefaultUserIcon.png" // Ruta absoluta corregida
          roundedCircle
          style={{
            width: "8rem",
            height: "8rem",
            objectFit: "cover",
            border: "5px solid #ffd600",
          }}
          className="mb-3 shadow-sm"
        />
        <h4 className="fw-bold">{usuario.nombre}</h4>
        <p className="text-muted" style={{ marginTop: "-5px" }}>
          Rol: {usuario.rol}
        </p>
      </div>

      <Container
        className="p-4 rounded"
        style={{
          backgroundColor: "white",
          borderRadius: "12px",
          border: "2px solid black",
          boxShadow: "3px 3px 0px black",
        }}
      >
        <Tabs defaultActiveKey="pedido" id="fill-tab" className="mb-3" fill>
          <Tab
            eventKey="pedido"
            title="Mis Pedidos"
            style={{
              backgroundColor: "white",
              borderRadius: "10px",
              border: "1px solid black",
            }}
          >
            {/* Componente Pedidos en modo Comprador (sin prop modoVendedor) */}
            <Pedidos usuario={usuario} />
          </Tab>

          <Tab
            eventKey="profile"
            title="Mi Perfil"
            style={{
              backgroundColor: "white",
              borderRadius: "10px",
            }}
          >
            <UserCard />
          </Tab>
        </Tabs>
      </Container>
    </Container>
  );
}