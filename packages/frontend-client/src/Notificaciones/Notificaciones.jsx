import { useEffect, useState } from "react";
import axios from "axios";
import { useUser } from "../Context/UserContext";
import "./Notificaciones.css";
import Container from "react-bootstrap/Container";
import Tabs from "react-bootstrap/Tabs";
import Tab from "react-bootstrap/Tab";
import { API_URL } from "../config"; // <--- Importamos la URL correcta

export default function Notificaciones() {
  const { usuario } = useUser();
  const [noLeidas, setNoLeidas] = useState([]);
  const [leidas, setLeidas] = useState([]);

  useEffect(() => {
    if (usuario?.id) {
      // CORREGIDO: Usamos API_URL en lugar de BASE_URL
      axios
        .get(`${API_URL}/notificaciones/no-leidas?usuarioId=${usuario.id}`)
        .then((res) => {
          setNoLeidas(res.data.items || []); // Agregamos fallback por seguridad
        })
        .catch((err) => console.error("Error cargando no leídas:", err));

      axios
        .get(`${API_URL}/notificaciones/leidas?usuarioId=${usuario.id}`)
        .then((res) => {
          setLeidas(res.data.items || []);
        })
        .catch((err) => console.error("Error cargando leídas:", err));
    }
  }, [usuario]);

  const marcarComoLeida = (id) => {
    // CORREGIDO: Usamos API_URL
    axios
      .patch(`${API_URL}/notificaciones/${id}/leida`)
      .then(() => {
        setNoLeidas((prevNoLeidas) => {
          const noti = prevNoLeidas.find((n) => n.id === id);
          if (!noti) return prevNoLeidas;

          setLeidas((prevLeidas) => [
            ...prevLeidas,
            { ...noti, leida: true, fechaLeida: new Date().toISOString() },
          ]);

          return prevNoLeidas.filter((n) => n.id !== id);
        });
      })
      .catch((err) => console.error("Error al marcar como leída:", err));
  };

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