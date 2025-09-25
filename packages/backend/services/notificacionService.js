import { Notificacion } from "../models/entities/Notificacion.js";
import { notificacionTemplates } from "../utils/notificacionTemplates.js";
import { idSchema } from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class NotificacionService {
  constructor(notificacionRepository) {
    this.notificacionRepository = notificacionRepository;
    this.nextId = 1; // Nota: La gestión de IDs debería ser responsabilidad de la capa de persistencia.
  }

  /**
   * Crea una Notificacion y la persiste.
   * @param {Usuario} usuarioDestino - El usuario receptor.
   * @param {string} mensaje - El contenido del mensaje.
   * @returns {Promise<Notificacion>} La notificacion creada.
   */
  async crearNotificacion(usuarioDestino, mensaje) {
    const notificacion = new Notificacion(
      this.nextId++,
      usuarioDestino,
      mensaje,
    );
    return this.notificacionRepository.crear(notificacion);
  }

  /**
   * Genera y envia una notificacióo para un pedido recien creado.
   * @param {object} pedidoCreadoDTO - DTO con la informacion del pedido.
   * @returns {Promise<Notificacion>} La notificacion creada.
   */
  async notificarPedidoCreado(pedidoCreadoDTO) {
    const { vendedor, comprador, productos, total, direccion } =
      pedidoCreadoDTO;
    const mensaje = notificacionTemplates.pedidoCreado(
      comprador.nombre,
      productos.map((p) => p.titulo),
      total,
      direccion,
    );
    return this.crearNotificacion(vendedor, mensaje);
  }

  /**
   * Genera y envia una notificacion cuando un pedido es enviado.
   * @param {object} pedidoEnviadoDTO - DTO con la informacion del envio.
   * @returns {Promise<Notificacion>} La notificación creada.
   */
  async notificarPedidoEnviado(pedidoEnviadoDTO) {
    const { comprador, pedido } = pedidoEnviadoDTO;
    const mensaje = notificacionTemplates.pedidoEnviado(pedido.id);
    return this.crearNotificacion(comprador, mensaje);
  }

  /**
   * Genera y envia una notificacion cuando un pedido es cancelado.
   * @param {object} pedidoCanceladoDTO - DTO con la informacion de la cancelacion.
   * @returns {Promise<Notificacion>} La notificación creada.
   */
  async notificarPedidoCancelado(pedidoCanceladoDTO) {
    const { vendedor, comprador, pedido } = pedidoCanceladoDTO;
    const mensaje = notificacionTemplates.pedidoCancelado(
      comprador.nombre,
      pedido.id,
    );
    return this.crearNotificacion(vendedor, mensaje);
  }

  /**
   * Obtiene la lista de notificaciones para un usuario concreto.
   * @param {string} idUsuario - El ID del usuario.
   * @returns {Promise<Notificacion[]>} Una lista de notificaciones.
   * @throws {ErrorDeValidacion} Si el ID de usuario no es valido.
   */
  async listarPorUsuario(idUsuario) {
    const result = idSchema.safeParse(idUsuario);
    if (result.error) {
      throw new ErrorDeValidacion("params");
    }
    return this.notificacionRepository.listarPorUsuario(result.data);
  }

  /**
   * Marca una notificacion especifica como leida.
   * @param {string} id - El ID de la notificación a marcar como leida.
   * @returns {Promise<Notificacion>} La notificacion actualizada.
   * @throws {ErrorDeValidacion} Si el ID de la notificación no es valido.
   */
  async marcarComoLeida(id) {
    const result = idSchema.safeParse(id);
    if (result.error) {
      throw new ErrorDeValidacion("params");
    }
    return this.notificacionRepository.marcarComoLeida(result.data);
  }
}
