import { Usuario } from "../entities/Usuario.js";
import { UsuarioNoExiste } from "../../errors/UsuarioNoExiste.js";
import mongoose from "mongoose";
import { usuarioSchema } from "../../schemas/pedidoSchemaMongo.js";
import { DatosYaExistentes } from "../../errors/DatosYaExistentes.js";

export class UsuarioRepository {
  constructor() {
    this.UsuarioModel = mongoose.model("Usuarios", usuarioSchema);
  }

  /**
   * Guarda un usuario en la bdd.
   * @param {Usuario} usuario - La instancia de Usuario a guardar.
   * @returns {Promise<object>} El usuario guardado como un objeto plano.
   */
  crear(usuario) {
    return this.UsuarioModel.findOne()
      .sort({ id: -1 })
      .then((ultimoUsuario) => {
        const maxId = ultimoUsuario ? parseInt(ultimoUsuario.id) : 0;
        usuario.id = String(maxId + 1);
        return this.UsuarioModel.create(usuario.toJSON());
      })
      .then((newUser) => {
        // Devolvemos un objeto plano (POJO) para evitar errores de serialización.
        return newUser.toJSON();
      });
  }

  /**
   * Busca un usuario por su ID en Mongo.
   * @param {string} id - El ID del usuario a buscar.
   * @returns {Promise<Usuario>} El usuario encontrado.
   * @throws {UsuarioNoExiste} Si no se encuentra el usuario.
   */
  buscarUsuario(id) {
    return this.UsuarioModel.findOne({ id: String(id) })
      .lean()
      .then((usuarioBuscado) => {
        if (!usuarioBuscado) {
          throw new UsuarioNoExiste(id);
        }
        return mapToUsuario(usuarioBuscado);
      });
  }

  buscarUsuarioBD(idLogico) {
    return this.UsuarioModel.findOne({ id: idLogico });
  }

  /**
 * Devuelve los usuarios paginados y el total.
 * @param {object} params - Parámetros de paginado.
 * @param {number} params.limit - Cantidad máxima de usuarios.
 * @param {number} params.offset - Desde qué usuario empezar.
 * @returns {Promise<{ items: Usuario[], total: number }>}
 */
buscarTodos({ limit, offset }) {
  return Promise.all([
    this.UsuarioModel.countDocuments(), // total de usuarios
    this.UsuarioModel.find()
      .skip(offset)
      .limit(limit)
      .lean()
  ]).then(([total, usuarios]) => {
    return {
      items: mapToUsuarios(usuarios),
      total
    };
  });
}

  chequeoRegistro(mail, telefono){
    return this.existeMailOTelefono(mail, telefono)
    .then((usuario) => {
      if(usuario){
        throw new DatosYaExistentes()
      }
    })
  }

  connectDB(uri) {
    return mongoose
      .connect(uri)
      .then(() => console.log("Conectado a MongoDB desde UsuarioRepository"))
      .catch((err) =>
        console.error("Error de conexión en UsuarioRepository", err),
      );
  }

  existeMailOTelefono(mail, telefono){
    const usuarioBuscado = this.UsuarioModel.findOne({
    $or: [{ email: mail }, { telefono: telefono }],
    }).lean();
    return usuarioBuscado
  }
}

// --- Funciones de Mapeo ---

function mapToUsuario(dataObject) {
  if (!dataObject) return null;
  const { id, nombre, email, telefono, tipo, fechaAlta } = dataObject;
  return new Usuario(
    String(id),
    nombre,
    email,
    telefono,
    tipo,
    new Date(fechaAlta),
  );
}

function mapToUsuarios(dataObjects) {
  return dataObjects.map(mapToUsuario);
}
