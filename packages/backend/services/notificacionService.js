import { Notificacion } from "../models/entities/Notificacion.js";
import { notificacionTemplates } from "../utils/notificacionTemplates.js";

export class NotificacionService {
  constructor(notificacionRepository) {
    this.notificacionRepository = notificacionRepository;
  }

  notificarPedidoCreado(pedido) {
    const { vendedorId, compradorId, items, total, direccion } = pedido;
    const mensaje = notificacionTemplates.pedidoCreado(
      compradorId,
      items,
      total,
      direccion,
    );
    const notificacion = new Notificacion(null, vendedorId, mensaje);
    return this.notificacionRepository.crear(notificacion);
  }

  notificarPedidoCancelado(pedido) {
    const mensaje = notificacionTemplates.pedidoCancelado(
      pedido.compradorId,
      pedido.pedidoId,
    );
    const notificacion = new Notificacion(null, pedido.destinatarioId, mensaje);
    return this.notificacionRepository.crear(notificacion);
  }

  notificarPedidoPreparado(pedidoId, compradorId) {
    const mensaje = notificacionTemplates.pedidoPreparado(pedidoId);
    const notificacion = new Notificacion(null, compradorId, mensaje);
    return this.notificacionRepository.crear(notificacion);
  }

  notificarPedidoEnviado(pedidoId, compradorId) {
    const mensaje = notificacionTemplates.pedidoEnviado(pedidoId);
    const notificacion = new Notificacion(null, compradorId, mensaje);
    return this.notificacionRepository.crear(notificacion);
  }

  notificarRecepcionConfirmada(pedidoId, vendedorId) {
    const mensaje = notificacionTemplates.pedidoRecibido(pedidoId);
    const notificacion = new Notificacion(null, vendedorId, mensaje);
    return this.notificacionRepository.crear(notificacion);
  }

  listarPorUsuario(id, filtros = {}) {
    const { estado, limit = 10, offset = 0 } = filtros;
    const filtroDb = { usuarioDestino: Number(id) };
    if (estado === "leida") filtroDb.leida = true;
    if (estado === "no-leida") filtroDb.leida = false;
    return this.notificacionRepository.listaDeNotificaconesPaginadas(filtroDb, {
      limit: Number(limit),
      offset: Number(offset),
    });
  }

  marcarComoLeida(id) {
    return this.notificacionRepository.marcarComoLeida(id);
  }
}
