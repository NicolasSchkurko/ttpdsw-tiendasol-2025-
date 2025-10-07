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

  async crear(notificacion) {
    const ultimaNotif = await this.NotificacionModel.findOne().sort({ id: -1 });
    const maxId = ultimaNotif ? parseInt(ultimaNotif.id) : 0;
    notificacion.id = String(maxId + 1);

    const notificacionCreada = await this.NotificacionModel.create(
      notificacion.toJSON(),
    );
    return mapToNotificacion(notificacionCreada);
  }

  async listarPorUsuario(idUsuario) {
    const notificaciones = await this.NotificacionModel.find({
      "usuarioDestino.id": String(idUsuario),
    }).lean();
    return notificaciones.map(mapToNotificacion);
  }

  async marcarComoLeida(id) {
    const notificacionActualizada =
      await this.NotificacionModel.findOneAndUpdate(
        { id: String(id) },
        { $set: { leida: true, fechaLeida: new Date() } },
        { new: true },
      ).lean();

    return mapToNotificacion(notificacionActualizada);
  }

  async connectDB(uri) {
    await mongoose
      .connect(uri)
      .then(() =>
        console.log("Conectado a MongoDB desde NotificacionRepository"),
      )
      .catch((err) =>
        console.error("Error de conexión en NotificacionRepository", err),
      );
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
