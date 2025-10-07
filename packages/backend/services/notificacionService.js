import { Notificacion } from "../models/entities/Notificacion.js";
import { notificacionTemplates } from "../utils/notificacionTemplates.js";
import { idParamSchema } from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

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
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Notificacion[]>} Una lista de notificaciones.
   */
  async listarPorUsuario(req) {
    const result = idParamSchema.safeParse(req.params);
    if (result.error) {
      throw new ErrorDeValidacion("params", result.error.errors);
    }
    
    const { id } = result.data;
    return this.notificacionRepository.listarPorUsuario(id);
  }

  /**
   * Marca una notificación específica como leída.
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Notificacion>} La notificación actualizada.
   */
  async marcarComoLeida(req) {
    const result = idParamSchema.safeParse(req.params);
    if (result.error) {
      throw new ErrorDeValidacion("params", result.error.errors);
    }
    
    const { id } = result.data;
    return this.notificacionRepository.marcarComoLeida(id);
  }
}

