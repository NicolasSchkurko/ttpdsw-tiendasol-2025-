import axios from "axios";

const API_URL = "http://localhost:3000/api/pedidos";

// =================================================================
// --- GETTERS (Obtención de datos) ---
// =================================================================

/**
 * Obtiene todos los pedidos desde la base de datos.
 * Se usa internamente para luego filtrar por usuario/vendedor.
 */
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

/**
 * Obtiene el detalle completo de un pedido por su ID.
 */
const getPedidoById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al obtener detalle del pedido ${id}:`, error);
    throw error;
  }
};

/**
 * Busca los pedidos de un COMPRADOR específico.
 * @param {string | number} idUsuario - ID del usuario comprador.
 */
const buscarPedidosDeUsuario = async (idUsuario) => {
  try {
    const pedidos = await getPedidos();
    // Convertimos ambos a String para comparar sin problemas de tipos (number vs string)
    return pedidos.filter((p) => String(p.compradorId) === String(idUsuario));
  } catch (error) {
    console.error("Error filtrando pedidos de usuario:", error);
    return [];
  }
};

/**
 * Busca los pedidos de un VENDEDOR específico.
 * @param {string | number} idVendedor - ID del vendedor.
 */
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

/**
 * Crea un nuevo pedido en la base de datos.
 */
const crearPedido = async (pedidoDto) => {
  try {
    console.log("📦 Enviando pedido al backend:", pedidoDto);
    const response = await axios.post(API_URL, pedidoDto);
    return response.data;
  } catch (error) {
    console.error("❌ Error al crear pedido:", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Error al crear el pedido.");
  }
};

/**
 * Actualiza el estado de un pedido.
 * Sirve para: "aceptar", "enviar", "cancelar", "confirmar".
 * * @param {number|string} idPedido - ID del pedido a modificar.
 * @param {string} accion - La acción a ejecutar (ej: 'aceptar', 'cancelar').
 * @param {number|string} usuarioId - ID del usuario que ejecuta la acción (se convertirá a Number).
 * @param {string} [motivo] - (Opcional) Motivo de cancelación si la acción es 'cancelar'.
 */
const actualizarEstadoPedido = async (idPedido, accion, usuarioId, motivo = null) => {
  try {
    const body = {
      usuarioId: Number(usuarioId),
    };

    // Si hay un motivo (para cancelaciones), lo agregamos al body
    if (motivo) {
      body.motivo = motivo;
    }

    const response = await axios.post(`${API_URL}/${idPedido}/${accion}`, body);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al ejecutar acción '${accion}' en pedido ${idPedido}:`, error.response?.data || error.message);
    throw error;
  }
};

// =================================================================
// --- EXPORTACIÓN ---
// =================================================================

export {
  getPedidos,
  getPedidoById,
  crearPedido,
  buscarPedidosDeUsuario,
  buscarPedidosDeVendedor,
  actualizarEstadoPedido,
};