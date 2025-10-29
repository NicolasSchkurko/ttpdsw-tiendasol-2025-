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
      .sort({ _id: -1 }) // Ordenamos por _id
      .then((ultimoUsuario) => {
        const maxId = ultimoUsuario ? parseInt(ultimoUsuario._id) : 0;
        usuario._id = String(maxId + 1); // Asignamos a _id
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
    // Usamos findById que busca por _id
    return this.UsuarioModel.findById(String(id))
      .lean()
      .then((usuarioBuscado) => {
        if (!usuarioBuscado) {
          throw new UsuarioNoExiste(id);
        }
        return mapToUsuario(usuarioBuscado);
      });
  }

  buscarUsuarioBD(idLogico) {
    // Usamos findById que busca por _id
    return this.UsuarioModel.findById(idLogico);
  }

  /**
   * Devuelve los usuarios paginados y el total.
   * @param {object} opciones - Parámetros de paginado y orden.
   * @returns {Promise<{ items: Usuario[], total: number }>}
   */
  buscarTodos(opciones = {}) {
    // 1. Extraemos las opciones (defaults vienen del service)
    const { limite, offset, sortBy, sortOrder } = opciones;

    // 2. Creamos el objeto de ordenamiento para Mongoose
    const sort = { [sortBy]: sortOrder === "asc" ? 1 : -1 };

    // 3. Creamos la consulta para contar el total de documentos
    const totalPromise = this.UsuarioModel.countDocuments(); // No hay filtros aquí

    // 4. Creamos la consulta principal aplicando orden, skip y limit
    const usuariosPromise = this.UsuarioModel.find() // Sin filtros
      .sort(sort)
      .skip(offset)
      .limit(limite)
      .lean()
      .then((usuarios) => mapToUsuarios(usuarios)); // Mapeamos

    // 5. Ejecutamos ambas promesas en paralelo
    return Promise.all([usuariosPromise, totalPromise]).then(
      ([items, total]) => {
        // 6. Devolvemos el objeto que espera el servicio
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
  // Leemos _id en lugar de id
  const { _id, nombre, email, telefono, tipo, fechaAlta } = dataObject;
  return new Usuario(
    String(_id),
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
