import { Usuario } from "../entities/Usuario.js";
import { UsuarioNoExiste } from "../../errors/UsuarioNoExiste.js";
import mongoose from "mongoose";
import { usuarioSchema } from "../../schemas/pedidoSchemaMongo.js";
import { DatosYaExistentes } from "../../errors/DatosYaExistentes.js";

export class UsuarioRepository {
  constructor() {
    this.UsuarioModel = mongoose.model("Usuarios", usuarioSchema);
  }

  buscarPorEmail(email) {
    return this.UsuarioModel.findOne({ email })
      .lean()
      .then((usuarioBuscado) => {
        if (!usuarioBuscado) return null;
        return mapToUsuario(usuarioBuscado);
      });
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
        const maxId = ultimoUsuario ? ultimoUsuario.id : 0;
        usuario.id = maxId + 1;
        return this.UsuarioModel.create(usuario.toJSON());
      })
      .then((newUser) => {
        return newUser.toJSON();
      });
  }

  /**
   * Busca un usuario por su ID en Mongo.
   * @param {number} id - El ID del usuario a buscar.
   * @returns {Promise<Usuario>} El usuario encontrado.
   * @throws {UsuarioNoExiste} Si no se encuentra el usuario.
   */
  buscarUsuario(id) {
    console.log("Buscando usuario con ID:", id, "Tipo:", typeof id);
    return this.UsuarioModel.findOne({ id: Number(id) })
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
   * @param {object} opciones - Parámetros de paginado y orden.
   * @returns {Promise<{ items: Usuario[], total: number }>}
   */
  buscarTodos(opciones = {}) {
    const { limite, offset, sortBy, sortOrder } = opciones;
    const sort = { [sortBy]: sortOrder === "asc" ? 1 : -1 };
    const totalPromise = this.UsuarioModel.countDocuments();
    const usuariosPromise = this.UsuarioModel.find()
      .sort(sort)
      .skip(offset)
      .limit(limite)
      .lean()
      .then((usuarios) => mapToUsuarios(usuarios));

    return Promise.all([usuariosPromise, totalPromise]).then(
      ([items, total]) => {
        return { items, total };
      },
    );
  }

  chequeoRegistro(mail, telefono) {
    return this.existeMailOTelefono(mail, telefono).then((usuario) => {
      if (usuario) {
        throw new DatosYaExistentes();
      }
    });
  }

  connectDB(uri) {
    return mongoose
      .connect(uri)
      .then(() => console.log("Conectado a MongoDB desde UsuarioRepository"))
      .catch((err) =>
        console.error("Error de conexión en UsuarioRepository", err),
      );
  }

  existeMailOTelefono(mail, telefono) {
    const usuarioBuscado = this.UsuarioModel.findOne({
      $or: [{ email: mail }, { telefono: telefono }],
    }).lean();
    return usuarioBuscado;
  }
}

// --- Funciones de Mapeo ---

function mapToUsuario(dataObject) {
  if (!dataObject) return null;
  const { id, nombre, email, password, telefono, tipo, fechaAlta } = dataObject;
  console.log(dataObject);
  return new Usuario(
    id,
    nombre,
    email,
    telefono,
    tipo,
    password,
    new Date(fechaAlta),
  );
}

function mapToUsuarios(dataObjects) {
  return dataObjects.map(mapToUsuario);
}
