import { Notificacion } from "../models/entities/Notificacion.js";
import { notificacionTemplates } from "../utils/notificacionTemplates.js";

export class NotificacionService {
  constructor(notificacionRepository) {
    this.notificacionRepository = notificacionRepository;
  }

  /**
   * Genera y envía una notificación para un pedido recién creado.
   * @param {object} dto - DTO con la información del pedido.
   * @returns {Promise<Notificacion>} La notificación creada.
   */
  notificarPedidoCreado(pedido) {
    const { vendedor, comprador, items, total, direccion } = pedido;

    // genero el mensaje de la notificación
    const mensaje = notificacionTemplates.pedidoCreado(
      comprador.nombre,
      items.map((p) => p.producto.titulo),
      total,
      direccion,
    );

    // Creo una nueva instancia de notificación
    const notificacion = new Notificacion(null, vendedor, mensaje);

    // Return la promesa para crear la notificación
    return this.notificacionRepository.crear(notificacion);
  }

  notificarPedidoCancelado(pedido){
    const mensaje = notificacionTemplates.pedidoCancelado(pedido.comprador, pedido.id)

    const notificacion = new Notificacion(null ,pedido.vendedor, mensaje)

    return this.notificacionRepository.crear(notificacion)
  }

  notificarPedidoEnviado(pedido){
    const mensaje = notificacionTemplates.pedidoEnviado(pedido.id)

    const notificacion = new Notificacion(null, pedido.comprador, mensaje)

    return this.notificacionRepository.crear(notificacion)
  }

  /**
 * Obtiene la lista paginada de notificaciones para un usuario concreto.
 * @param {string} id - El ID del usuario.
 * @param {object} filtros - Filtros y paginación.
 * @returns {Promise<{ items: Notificacion[], total: number }>}
 */
listarPorUsuario(id, filtros = {}) {
  const { estado, limit = 10, offset = 0 } = filtros;
  const filtroDb = {};

  filtroDb["usuarioDestino.id"] = String(id);

  if (estado === "leida") filtroDb["leida"] = true;
  if (estado === "no-leida") filtroDb["leida"] = false;

  return this.notificacionRepository.listaDeNotificaconesPaginadas(filtroDb, { limit: Number(limit), offset: Number(offset) });
}

  /**
   * Marca una notificación específica como leída.
   * @param {string} id - El ID de la notificación.
   * @returns {Promise<Notificacion>} La notificación actualizada.
   */
  marcarComoLeida(id) {
    return this.notificacionRepository.marcarComoLeida(id);
  }
}
