import { Usuario } from "../entities/Usuario.js";
import { UsuarioNoExiste } from "../../errors/UsuarioNoExiste.js";
import mongoose from "mongoose";
import { usuarioSchema } from "../../schemas/pedidoSchemaMongo.js";

export class UsuarioRepository {
  constructor() {
    this.UsuarioModel = mongoose.model("Usuarios", usuarioSchema);
  }

  /**
   * Guarda un usuario en la bdd.
   * @param {Usuario} usuario - La instancia de Usuario a guardar.
   * @returns {Promise<object>} El usuario guardado como un objeto plano.
   */
  async crear(usuario) {
    const ultimoUsuario = await this.UsuarioModel.findOne().sort({ id: -1 });
    const maxId = ultimoUsuario ? parseInt(ultimoUsuario.id) : 0;

    usuario.id = String(maxId + 1);

    const newUser = await this.UsuarioModel.create(usuario.toJSON());
    // Devolvemos un objeto plano (POJO) para evitar errores de serialización.
    return newUser.toJSON();
  }

  /**
   * Busca un usuario por su ID en Mongo.
   * @param {string} id - El ID del usuario a buscar.
   * @returns {Promise<Usuario>} El usuario encontrado.
   * @throws {UsuarioNoExiste} Si no se encuentra el usuario.
   */
  async buscarUsuario(id) {
    const usuarioBuscado = await this.UsuarioModel.findOne({
      id: String(id),
    }).lean();

    if (!usuarioBuscado) {
      throw new UsuarioNoExiste(id);
    }

    return mapToUsuario(usuarioBuscado);
  }

  async buscarUsuarioBD(idLogico) {
    return await this.UsuarioModel.findOne({ id: idLogico });
  }

  /**
   * Devuelve todos los usuarios del sistema desde Mongo.
   * @returns {Promise<Usuario[]>} Un array de instancias de Usuario.
   */
  async buscarTodos() {
    const usuarios = await this.UsuarioModel.find().lean();
    return mapToUsuarios(usuarios);
  }

  async connectDB(uri) {
    await mongoose
      .connect(uri)
      .then(() => console.log("Conectado a MongoDB desde UsuarioRepository"))
      .catch((err) =>
        console.error("Error de conexión en UsuarioRepository", err),
      );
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
