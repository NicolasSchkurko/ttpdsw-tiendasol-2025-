export const notificacionTemplates = {
  pedidoCreado: (compradorId, productos, total, direccion) =>
    `Nuevo pedido del comprador ${compradorId}:\n` +
    `\tProductos: ${productos.join(", ")}\n` +
    `\tTotal: $${total}\n` +
    `\tEntregar en: ${direccion.calle} ${direccion.altura}, ${direccion.piso ? `Piso ${direccion.piso}, ` : ""}${direccion.ciudad}, ${direccion.provincia}, ${direccion.pais}`,
  pedidoPreparado: (pedidoId) => `¡Tu pedido #${pedidoId} se está preparando!`,
  pedidoEnviado: (pedidoId) => `¡Tu pedido #${pedidoId} está en camino!`,
  pedidoCanceladoPorVendedor: (pedidoId) =>
    `Lamentamos comunicarte que tu pedido #${pedidoId} ha sido cancelado por el vendedor.`,
  pedidoCanceladoPorComprador: (compradorId, pedidoId) =>
    `El pedido #${pedidoId} realizado por el comprador ${compradorId} fue cancelado.`,
  pedidoRecibido: (pedidoId) =>
    `El pedido #${pedidoId} fue recibido por el comprador.`,
};
