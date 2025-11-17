import axios from "axios";

const API_URL = "http://localhost:3000/api/pedidos";

/**
 * Obtiene todos los pedidos desde la base de datos.
 */
const getPedidos = async () => {
  try {
    const response = await axios.get(API_URL);
    // El backend devuelve { pedidos: [...], paginacion: {...} }
    return response.data.pedidos;
  } catch (error) {
    console.error("Error al obtener los pedidos:", error);
    throw new Error(
      error.response?.data?.message || "No se pudieron obtener los pedidos."
    );
  }
};

export async function crearPedido(pedidoDto) {
  const response = await axios.post('/api/pedidos', pedidoDto);
  return response.data;
}

/**
 * Busca los pedidos de un usuario específico.
 * @param {string | number} idUsuario - ID del usuario comprador.
 */
const buscarPedidosDeUsuario = async (idUsuario) => {
  const pedidos = await getPedidos();

  // Filtra los pedidos cuyo comprador.id coincide con el idUsuario
  const pedidosDelUsuario = pedidos.filter(
    (p) => String(p.comprador.id) === String(idUsuario)
  );

  return pedidosDelUsuario;
};

export { getPedidos, buscarPedidosDeUsuario };