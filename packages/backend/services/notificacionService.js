import { Notificacion } from "../models/entities/Notificacion.js";
import { notificacionTemplates } from "../utils/notificacionTemplates.js";

export class NotificacionService {
  constructor(notificacionRepository) {
    this.notificacionRepository = notificacionRepository;
    this.nextId = 1;
  }

  crearNotificacion(usuarioDestino, mensaje) {
    const notificacion = new Notificacion(
      this.nextId++,
      usuarioDestino,
      mensaje
    );
    return this.notificacionRepository.crear(notificacion);
  }

  notificarPedidoCreado(vendedor, comprador, productos, total, direccion) {
    const mensaje = notificacionTemplates.pedidoCreado(comprador.nombre, productos.map(p => p.titulo), total, direccion);
    return this.crearNotificacion(vendedor, mensaje);
  }


  notificarPedidoEnviado(comprador, pedido) {
    const mensaje = notificacionTemplates.pedidoEnviado(pedido.id);
    return this.crearNotificacion(comprador, mensaje);
  }

  notificarPedidoCancelado(vendedor, comprador, pedido) {
    const mensaje = notificacionTemplates.pedidoCancelado(comprador.nombre, pedido.id);
    return this.crearNotificacion(vendedor, mensaje);
  }

  listarPorUsuario(idUsuario) {
    return this.notificacionRepository.listarPorUsuario(idUsuario);
  }

  marcarComoLeida(id) {
    return this.notificacionRepository.marcarComoLeida(id);
  }
}
