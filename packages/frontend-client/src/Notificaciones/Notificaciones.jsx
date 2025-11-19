import { useEffect, useState } from "react";
import axios from "axios";
import { useUser } from "../Context/UserContext";
import "./Notificaciones.css";

export default function Notificaciones() {
    const { usuario } = useUser();
    const [noLeidas, setNoLeidas] = useState([]);
    const [leidas, setLeidas] = useState([]);

    useEffect(() => {
        if (usuario?.id) {
            axios.get(`http://localhost:3000/api/notificaciones/no-leidas?usuarioId=${usuario.id}`)
                .then((res) => {
                    setNoLeidas(res.data.items);
                });
            axios.get(`http://localhost:3000/api/notificaciones/leidas?usuarioId=${usuario.id}`)
                .then((res) => {
                    setLeidas(res.data.items);
                });
        }
    }, [usuario]);

    const marcarComoLeida = (id) => {
        axios.patch(`http://localhost:3000/api/notificaciones/${id}/leida`).then(() => {
            setNoLeidas((prevNoLeidas) => {
                const noti = prevNoLeidas.find((n) => n.id === id);
                if (!noti) return prevNoLeidas;

                // Agregamos la notificación al array de leídas
                setLeidas((prevLeidas) => [
                    ...prevLeidas,
                    { ...noti, leida: true, fechaLeida: new Date().toISOString() },
                ]);

                // La quitamos del array de no leídas
                return prevNoLeidas.filter((n) => n.id !== id);
            });
        });
    };

    return (
        <div className="notificaciones-container">
            <h2>🔔 Notificaciones</h2>

            <section>
                <h4>No leídas</h4>
                {noLeidas.length === 0 ? (
                    <p>No tenés notificaciones nuevas.</p>
                ) : (
                    noLeidas.map((n) => (
                        <div key={n.id} className="notificacion no-leida">
                            <p>{n.mensaje}</p>
                            <button onClick={() => marcarComoLeida(n.id)}>Marcar como leída</button>
                        </div>
                    ))
                )}
            </section>

            <section>
                <h4>Leídas</h4>
                {leidas.length === 0 ? (
                    <p>No hay notificaciones anteriores.</p>
                ) : (
                    leidas.map((n) => (
                        <div key={n.id} className="notificacion leida">
                            <p>{n.mensaje}</p>
                            <small>{new Date(n.fechaLeida).toLocaleString()}</small>
                        </div>
                    ))
                )}
            </section>
        </div>
    );
}