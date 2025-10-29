import mongoose from "mongoose";
import { notificacionSchema } from "../../schemas/pedidoSchemaMongo.js";
import { Notificacion } from "../entities/Notificacion.js";
import { Usuario } from "../entities/Usuario.js";

export class NotificacionRepository {
  constructor() {
    this.NotificacionModel = mongoose.model(
      "Notificaciones",
      notificacionSchema,
    );
  }

  crear(notificacion) {
    return this.NotificacionModel.findOne()
      .sort({ id: -1 })
      .then((ultimaNotif) => {
        const maxId = ultimaNotif ? parseInt(ultimaNotif.id) : 0;
        notificacion.id = String(maxId + 1);

        return this.NotificacionModel.create(notificacion.toJSON());
      })
      .then((notificacionCreada) => {
        return mapToNotificacion(notificacionCreada);
      });
  }

  listaDeNotificacones(filtroDb = {}) {
    return this.NotificacionModel.find(filtroDb)
      .lean()
      .then((notificaciones) => notificaciones.map(mapToNotificacion));
  }

  /**
 * Devuelve las notificaciones paginadas y el total.
 * @param {object} filtroDb - Filtros de búsqueda.
 * @param {object} paginacion - Opciones de paginación.
 * @param {number} paginacion.limit
 * @param {number} paginacion.offset
 * @returns {Promise<{ items: Notificacion[], total: number }>}
 */
listaDeNotificaconesPaginadas(filtroDb = {}, paginacion = {}) {
  const { limit = 10, offset = 0 } = paginacion;

  return Promise.all([
    this.NotificacionModel.countDocuments(filtroDb),
    this.NotificacionModel.find(filtroDb).skip(offset).limit(limit).lean()
  ]).then(([total, notificaciones]) => ({
    items: notificaciones.map(mapToNotificacion),
    total
  }));
}

  marcarComoLeida(id) {
    return this.NotificacionModel.findOneAndUpdate(
      { id: String(id) },
      { $set: { leida: true, fechaLeida: new Date() } },
      { new: true },
    )
      .lean()
      .then((notificacionActualizada) => {
        if (!notificacionActualizada) {
          // Opcional: manejar el caso en que la notificación no se encuentra
          throw new Error(`Notificación con ID ${id} no encontrada.`);
        }
        return mapToNotificacion(notificacionActualizada);
      });
  }

  connectDB(uri) {
    return mongoose
      .connect(uri)
      .then(() => {
        console.log("Conectado a MongoDB desde NotificacionRepository");
      })
      .catch((err) => {
        console.error("Error de conexión en NotificacionRepository", err);
      });
  }
}

// --- Funciones de Mapeo ---

function mapToNotificacion(dataObject) {
  if (!dataObject) return null;

  const usuarioDestinoPlano = dataObject.usuarioDestino;
  const usuarioDestino = new Usuario(
    usuarioDestinoPlano.id,
    usuarioDestinoPlano.nombre,
    usuarioDestinoPlano.email,
    usuarioDestinoPlano.telefono,
    usuarioDestinoPlano.tipo,
    new Date(usuarioDestinoPlano.fechaAlta),
  );

  const notificacion = new Notificacion(
    String(dataObject.id),
    usuarioDestino,
    dataObject.mensaje,
  );

  notificacion.leida = dataObject.leida;
  notificacion.fechaLeida = dataObject.fechaLeida
    ? new Date(dataObject.fechaLeida)
    : null;
  notificacion.fechaAlta = new Date(dataObject.fechaAlta);

  return notificacion;
}
