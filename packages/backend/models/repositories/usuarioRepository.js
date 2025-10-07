import { Usuario } from "../entities/Usuario.js";
import { UsuarioNoExiste } from "../../errors/UsuarioNoExiste.js";

import mongoose from "mongoose";
import dotenv from "dotenv";
import { usuarioSchema2 } from "../../schemas/pedidoSchemaMongo.js";

dotenv.config();

export class UsuarioRepositorio {
  constructor() {
    this.mongoose = mongoose;
    this.ur = process.env.DB_USERS_URI;
    this.UsuarioModel = mongoose.model('Users', usuarioSchema2, 'Users');
  }

  /**
   * Guarda un usuario en la bdd.
   * @param {Usuario} usuario - La instancia de Usuario a guardar.
   * @returns {Promise<Usuario>} El usuario guardado.
   */
  async crear(usuario) {
    console.log("Objeto plano a guardar:", usuario.toJSON());

    const ultimoUsuario = await this.UsuarioModel.findOne().sort({ id: -1 });
    const maxId = ultimoUsuario ? parseInt(ultimoUsuario.id) : 0;
    
    usuario.id = String(maxId + 1);

    const mongooseUser = new this.UsuarioModel(usuario.toJSON());
    const newUser = await mongooseUser.save();
    return mapToUsuario(newUser);
  }

  /**
   * Busca un usuario por su ID en Mongo.
   * @param {string} id - El ID del usuario a buscar.
   * @returns {Promise<Usuario>} El usuario encontrado.
   * @throws {UsuarioNoExiste} Si no se encuentra el usuario.
   */
  async buscarUsuario(id) {
    const usuarioBuscado = await this.UsuarioModel.findOne({ id: String(id) }, { _id: 0 }).lean();

    if (!usuarioBuscado) {
      throw new UsuarioNoExiste(id);
    }

    return mapToUsuario(usuarioBuscado);
  }

    async buscarUsuarioBD(idLogico) {
      return await this.UsuarioModel.findOne({ id: idLogico });
    }

    async buscarUsuarioMongo(mongoId) {
      const usuarioPlano = await this.UsuarioModel.findById(mongoId).lean();
      if (!usuarioPlano) {
        throw new Error(`No se encontró el usuario con _id ${mongoId}`);
      }

  return usuarioPlano;
}


  /**
   * Devuelve todos los usuarios del sistema desde Mongo.
   * @returns {Promise<Usuario[]>} Un array de instancias de Usuario.
   */
  async buscarTodos() {
    const usuarios = await this.UsuarioModel.find({}, { _id: 0 }).lean();
    return mapToUsuarios(usuarios);
  }


  async connectDB() {
    this.mongoose.connect(this.ur)
      .then(() => { console.log("Conectado a MongoDB de Usuarios Repo"); })
      .catch((err) => { console.error("Error de conexion en Usuarios Repo", err); });
  }
}

// --- Funciones de Mapeo ---

function mapToUsuario(dataObject) {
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
