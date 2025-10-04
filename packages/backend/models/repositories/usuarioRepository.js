import fs from "node:fs/promises";
import path from "node:path";
import { Usuario } from "../entities/Usuario.js";
import { UsuarioNoExiste } from "../../errors/UsuarioNoExiste.js";

import mongoose from "mongoose";
import dotenv from "dotenv"
import usuarioSchema from "../../schemas/pedidoSchemaMongo.js"

dotenv.config()

export class UsuarioRepositorio {

  constructor() {
    this.mongoose = mongoose
    this.ur = process.env.DB_USERS_URI
    this.UsuarioModel =  mongoose.model('Users', usuarioSchema, 'Users')
  }

  static usuarioPath = path.join("data", "usuarios.json");

  /**
   * Guarda un nuevo usuario en la persistencia.
   * @param {Usuario} usuario - La instancia de Usuario a guardar.
   * @returns {Promise<Usuario>} El usuario guardado con su nuevo ID.
   */
  async crear(usuario) {
    const usuarios = await this.buscarTodos();
    const maxId = usuarios.reduce(
      (max, u) => (parseInt(u.id) > max ? parseInt(u.id) : max),
      0,
    );
    usuario.id = String(maxId + 1);

    usuarios.push(usuario);
    await fs.writeFile(
      UsuarioRepositorio.usuarioPath,
      JSON.stringify(usuarios, null, 2),
    );
    return usuario;
  }

  /**
   * Busca un usuario por su ID.
   * @param {string} id - El ID del usuario a buscar.
   * @returns {Promise<Usuario>} El usuario encontrado.
   * @throws {UsuarioNoExiste} Si no se encuentra el usuario.
   */
  async buscarUsuario(id) {
    const usuarioBuscado = await this.UsuarioModel.findOne({id: id}, {_id: 0}).lean()
    //console.log(usuarioBuscado)
    if (!usuarioBuscado) {
      throw new UsuarioNoExiste(id);
    }

    return mapToUsuario(usuarioBuscado);
  }

  /**
   * Devuelve todos los usuarios del sistema.
   * @returns {Promise<Usuario[]>} Un array de instancias de Usuario.
   */
  async buscarTodos() {
    const usuarios = await this.UsuarioModel.find({}, {_id: 0}).lean()
    return usuarios
  }

  async connectDB(){
      this.mongoose.connect(this.ur)
      .then(() => {console.log("Conectado a MongoDB de Usuarios Repo")})
      .catch((err) => {console.error("Error de conexion", err)})
    }
}

// Funciones de Mapeo

/**
 * Mapea un objeto de datos de usuario a una instancia de la clase Usuario.
 * @param {object} dataObject - El objeto de datos crudos.
 * @returns {Usuario} Una instancia de Usuario.
 */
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

/**
 * Mapea un array de objetos de datos a un array de instancias de Usuario.
 * @param {Array<object>} dataObjects - El array de objetos de datos.
 * @returns {Array<Usuario>} Un array de instancias de Usuario.
 */
function mapToUsuarios(dataObjects) {
  return dataObjects.map(mapToUsuario);
}
