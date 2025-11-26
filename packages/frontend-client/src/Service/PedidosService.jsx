import axios from "axios";
import { API_URL as BASE_URL } from "../config"; // <--- Importamos y renombramos

// Concatenamos /pedidos a la base
const API_URL = `${BASE_URL}/pedidos`;

// =================================================================
// --- GETTERS (Obtención de datos) ---
// =================================================================

const getPedidos = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data.items || response.data.pedidos || [];
  } catch (error) {
    console.error("Error al obtener los pedidos:", error);
    throw new Error(
      error.response?.data?.message || "No se pudieron obtener los pedidos."
    );
  }
};

const getPedidoById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al obtener detalle del pedido ${id}:`, error);
    throw error;
  }
};

const buscarPedidosDeUsuario = async (idUsuario) => {
  try {
    const pedidos = await getPedidos();
    return pedidos.filter((p) => String(p.compradorId) === String(idUsuario));
  } catch (error) {
    console.error("Error filtrando pedidos de usuario:", error);
    return [];
  }
};

const buscarPedidosDeVendedor = async (idVendedor) => {
  try {
    const pedidos = await getPedidos();
    return pedidos.filter((p) => String(p.vendedorId) === String(idVendedor));
  } catch (error) {
    console.error("Error filtrando pedidos de vendedor:", error);
    return [];
  }
};

// =================================================================
// --- ACCIONES (Crear y Modificar) ---
// =================================================================

const crearPedido = async (pedidoDto) => {
  try {
    console.log("📦 Enviando pedido al backend:", pedidoDto);
    const response = await axios.post(API_URL, pedidoDto);
    return response.data;
  } catch (error) {
    console.error(
      "❌ Error al crear pedido:",
      error.response?.data || error.message
    );
    throw new Error(
      error.response?.data?.message || "Error al crear el pedido."
    );
  }
};

const actualizarEstadoPedido = async (
  idPedido,
  accion,
  usuarioId,
  motivo = null
) => {
  try {
    const body = {
      usuarioId: Number(usuarioId),
    };
    if (motivo) {
      body.motivo = motivo;
    }

    const response = await axios.post(`${API_URL}/${idPedido}/${accion}`, body);
    return response.data;
  } catch (error) {
    console.error(
      `❌ Error al ejecutar acción '${accion}' en pedido ${idPedido}:`,
      error.response?.data || error.message
    );
    throw error;
  }
};

export {
  getPedidos,
  getPedidoById,
  crearPedido,
  buscarPedidosDeUsuario,
  buscarPedidosDeVendedor,
  actualizarEstadoPedido,
};