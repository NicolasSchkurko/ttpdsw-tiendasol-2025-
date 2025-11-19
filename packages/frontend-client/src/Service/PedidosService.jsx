import axios from "axios";

const API_URL = "http://localhost:3000/api/pedidos";

/**
 * Obtiene todos los pedidos desde la base de datos.
 */
const getPedidos = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data.pedidos;
  } catch (error) {
    console.error("Error al obtener los pedidos:", error);
    throw new Error(
      error.response?.data?.message || "No se pudieron obtener los pedidos.",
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
    console.error("Error al obtener detalle del pedido:", error);
    throw error;
  }
};

/**
 * Crea un nuevo pedido en la base de datos.
 */
const crearPedido = async (pedidoDto) => {
  try {
    console.log("📦 Pedido enviado al backend:", pedidoDto);
    const response = await axios.post(API_URL, pedidoDto);
    return response.data;
  } catch (error) {
    console.error("❌ Error al crear pedido:", error.message);
    throw error;
  }
};

/**
 * Busca los pedidos de un usuario específico.
 * @param {string | number} idUsuario - ID del usuario comprador.
 */
const buscarPedidosDeUsuario = async (idUsuario) => {
  const pedidos = await getPedidos();
  return pedidos.filter((p) => String(p.compradorId) === String(idUsuario));
};

/**
 * Busca los pedidos que pertenecen a un vendedor específico.
 * @param {string | number} idVendedor - ID del vendedor.
 */
const buscarPedidosDeVendedor = async (idVendedor) => {
  const pedidos = await getPedidos();
  return pedidos.filter((p) => String(p.vendedorId) === String(idVendedor));
};

// ✅ Exportación única
export {
  getPedidos,
  getPedidoById,
  crearPedido,
  buscarPedidosDeUsuario,
  buscarPedidosDeVendedor,
};
