import axios from "axios";
import { API_URL } from "../config";

const obtenerNoLeidas = async (usuarioId) => {
  try {
    const res = await axios.get(`${API_URL}/notificaciones/no-leidas?usuarioId=${usuarioId}`);
    return res.data.items || [];
  } catch (error) {
    console.error("Error obteniendo notificaciones no leídas:", error);
    return [];
  }
};

const obtenerLeidas = async (usuarioId) => {
  try {
    const res = await axios.get(`${API_URL}/notificaciones/leidas?usuarioId=${usuarioId}`);
    return res.data.items || [];
  } catch (error) {
    console.error("Error obteniendo notificaciones leídas:", error);
    return [];
  }
};

const marcarNotificacionLeida = async (idNotificacion) => {
  try {
    await axios.patch(`${API_URL}/notificaciones/${idNotificacion}/leida`);
    return true;
  } catch (error) {
    console.error(`Error marcando notificación ${idNotificacion} como leída:`, error);
    throw error;
  }
};

export { obtenerNoLeidas, obtenerLeidas, marcarNotificacionLeida };