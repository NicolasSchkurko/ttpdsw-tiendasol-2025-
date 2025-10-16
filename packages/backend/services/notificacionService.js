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
  notificarPedidoCreado(dto) {
    const { vendedor, comprador, items, total, direccion } = dto;

    // Generate the notification message
    const mensaje = notificacionTemplates.pedidoCreado(
      comprador.nombre,
      items.map((p) => p.producto.titulo),
      total,
      direccion,
    );

    // Create a new notification instance
    const notificacion = new Notificacion(null, vendedor, mensaje);

    // Return the promise for creating the notification
    return this.notificacionRepository.crear(notificacion);
  }

  notificarPedidoCancelado(pedido){
    const mensaje = notificacionTemplates.pedidoCancelado(pedido.comprador.nombre, pedido.id)

    const notificacion = new Notificacion(null , pedido.comprador, mensaje)

    this.notificacionRepository.crear(notificacion)
  
    return pedido
  }

  notificarPedidoEnviado(pedido){
    const mensaje = notificacionTemplates.pedidoEnviado(pedido.id)

    const notificacion = new Notificacion(null, pedido.comprador, mensaje)

    this.notificacionRepository.crear(notificacion)
  
    return pedido
  }

  /**
   * Obtiene la lista de notificaciones para un usuario concreto.
   * @param {string} id - El ID del usuario.
   * @returns {Promise<Notificacion[]>} Una lista de notificaciones.
   */
  listarPorUsuario(id, filtros = {}) {
    const { estado } = filtros;

    const filtroDb = {};

    filtroDb["usuarioDestino.id"] = String(id);

    if (estado === "leida") {
      filtroDb["leida"] = true;
    }
    if (estado === "no-leida") {
      filtroDb["leida"] = false;
    }

    return this.notificacionRepository.listaDeNotificacones(filtroDb);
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
