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
   * Devuelve todos los usuarios del sistema desde Mongo.
   * @returns {Promise<Usuario[]>} Un array de instancias de Usuario.
   */
  buscarTodos() {
    return this.UsuarioModel.find()
      .lean()
      .then((usuarios) => {
        return mapToUsuarios(usuarios);
      });
  }

  async chequeoRegistro(mail, telefono){
    console.log(mail," ", telefono)
    const usuarioBuscado =  await this.existeMailOTelefono(mail, telefono)

    console.log(usuarioBuscado)
    if(usuarioBuscado){
      throw new DatosYaExistentes();
    }
  }

  connectDB(uri) {
    return mongoose
      .connect(uri)
      .then(() => console.log("Conectado a MongoDB desde UsuarioRepository"))
      .catch((err) =>
        console.error("Error de conexión en UsuarioRepository", err),
      );
  }

  async existeMailOTelefono(mail, telefono){
    const usuarioBuscado = await this.UsuarioModel.findOne({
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
