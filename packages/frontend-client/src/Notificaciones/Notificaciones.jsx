import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../Context/UserContext";
import "./Notificaciones.css";
import Container from "react-bootstrap/Container";
import Tabs from "react-bootstrap/Tabs";
import Tab from "react-bootstrap/Tab";
import { 
  obtenerNoLeidas, 
  obtenerLeidas, 
  marcarNotificacionLeida 
} from "../Service/NotificacionService";

export default function Notificaciones() {
  const { usuario } = useUser();
  const navigate = useNavigate();
  const [noLeidas, setNoLeidas] = useState([]);
  const [leidas, setLeidas] = useState([]);

  useEffect(() => {
    if (!usuario) {
      navigate("/");
    }
  }, [usuario, navigate]);

  useEffect(() => {
    if (usuario?.id) {
      const cargarNotificaciones = async () => {
        const [listaNoLeidas, listaLeidas] = await Promise.all([
          obtenerNoLeidas(usuario.id),
          obtenerLeidas(usuario.id)
        ]);
        
        setNoLeidas(listaNoLeidas);
        setLeidas(listaLeidas);
      };

      cargarNotificaciones();
    }
  }, [usuario]);

  const marcarComoLeida = async (id) => {
    try {
      await marcarNotificacionLeida(id);

      setNoLeidas((prevNoLeidas) => {
        const noti = prevNoLeidas.find((n) => n.id === id);
        if (!noti) return prevNoLeidas;

        setLeidas((prevLeidas) => [
          ...prevLeidas,
          { ...noti, leida: true, fechaLeida: new Date().toISOString() },
        ]);
        return prevNoLeidas.filter((n) => n.id !== id);
      });

    } catch (error) {
      console.error("No se pudo actualizar el estado de la notificación");
    }
  };

  if (!usuario) return null;

  return (
    <Container className="my-4 notificaciones-container">
      <h2 className="mb-4">🔔 Notificaciones</h2>

      <Tabs
        defaultActiveKey="no-leidas"
        id="notificaciones-tabs"
        className="mb-3"
        fill
      >
        <Tab eventKey="no-leidas" title="No leídas">
          {noLeidas.length === 0 ? (
            <p>No tenés notificaciones nuevas.</p>
          ) : (
            noLeidas.map((n) => (
              <div key={n.id} className="notificacion no-leida">
                <p>{n.mensaje}</p>
                <button
                  onClick={() => marcarComoLeida(n.id)}
                  className="boton"
                >
                  Marcar como leída
                </button>
              </div>
            ))
          )}
        </Tab>

        <Tab eventKey="leidas" title="Leídas">
          {leidas.length === 0 ? (
            <p>No hay notificaciones anteriores.</p>
          ) : (
            leidas.map((n) => (
              <div key={n.id} className="notificacion leida">
                <p>{n.mensaje}</p>
                <small>
                  {n.fechaLeida
                    ? new Date(n.fechaLeida).toLocaleString()
                    : "Fecha desconocida"}
                </small>
              </div>
            ))
          )}
        </Tab>
      </Tabs>
    </Container>
  );
}