export const notificacionTemplates = {
  pedidoCreado: (comprador, productos, total, direccion) =>
    `Nuevo pedido de ${comprador}: ${productos} | Total: $${total} | Entregar en: ${direccion}`,

  pedidoEnviado: (pedidoId) =>
    `¡Tu pedido #${pedidoId} fue enviado!`,

  pedidoCancelado: (comprador, pedidoId) =>
    `El pedido #${pedidoId} realizado por ${comprador} fue cancelado.`
};
