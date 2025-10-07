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
  async notificarPedidoCreado(dto) {
    const { vendedor, comprador, items, total, direccion } = dto;
    const mensaje = notificacionTemplates.pedidoCreado(
      comprador.nombre,
      items.map((p) => p.producto.titulo),
      total,
      direccion,
    );
    const notificacion = new Notificacion(null, vendedor, mensaje);
    return this.notificacionRepository.crear(notificacion);
  }

  /**
   * Obtiene la lista de notificaciones para un usuario concreto.
   * @param {object} id - El objeto de la request de Express.
   * @returns {Promise<Notificacion[]>} Una lista de notificaciones.
   */
  async listarPorUsuario(id) {
    return this.notificacionRepository.listarPorUsuario(id);
  }

  /**
   * Marca una notificación específica como leída.
   * @param {object} id - El objeto de la request de Express.
   * @returns {Promise<Notificacion>} La notificación actualizada.
   */
  async marcarComoLeida(id) {
    return this.notificacionRepository.marcarComoLeida(id);
  }
}

