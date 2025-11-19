import { Usuario } from "../models/entities/Usuario.js";
import bcrypt from "bcrypt";

export class UsuarioService {
  constructor(usuarioRepository, notificacionService) {
    this.usuarioRepository = usuarioRepository;
    this.notificacionService = notificacionService;
  }

  async login(email, passwordPlano) {
    // 1. Traer usuario desde el repository

    const usuario = await this.usuarioRepository.buscarPorEmail(email);

    if (!usuario) {
      throw new Error("Usuario o contraseña inválidos");
    }

    // 2. Comparar la contraseña con bcrypt
    const coincide = await bcrypt.compare(passwordPlano, usuario.password);

    if (!coincide) {
      throw new Error("Usuario o contraseña inválidos");
    }

    // 3. Todo OK, devolver usuario
    return usuario;
  }

  /**
   * Recibe un DTO y maneja la creación de un usuario.
   * @param {object} usuarioDto - DTO con los datos para crear un usuario.
   * @returns {Promise<Usuario>} El usuario creado.
   */
  crear(usuarioDto) {
    const saltRounds = 10;
    return this.usuarioRepository
      .chequeoRegistro(usuarioDto.email, usuarioDto.telefono)
      .then(() => bcrypt.hash(usuarioDto.password, saltRounds))
      .then((hashedPassword) => {
        const nuevoUsuario = new Usuario(
          null,
          usuarioDto.nombre,
          usuarioDto.email,
          usuarioDto.telefono,
          usuarioDto.tipo,
          hashedPassword,
          new Date(),
        );
        return this.usuarioRepository.crear(nuevoUsuario);
      });
  }

  /**
   * Devuelve los usuarios paginados.
   * @param {object} params - Parámetros de paginado y orden.
   * @returns {Promise<{ items: Usuario[], paginacion: object }>} Un objeto con la lista de usuarios y la paginación.
   */
  async buscarTodos(params = {}) {
    // 1. Extraemos params y establecemos defaults (incluyendo sorting)
    const {
      pagina = 1,
      limite = 10,
      sortBy = "nombre", // Default ordenar por nombre
      sortOrder = "asc",
    } = params;

    // 2. Parseamos valores y calculamos offset
    const parsedPagina = Number(pagina) || 1;
    const parsedLimite = Number(limite) || 10;
    const offset = (parsedPagina - 1) * parsedLimite;

    // 3. Preparamos opciones para el repositorio
    const opcionesRepo = {
      limite: parsedLimite,
      offset,
      sortBy,
      sortOrder,
    };

    // 4. El repo devuelve { items, total }
    return await this.usuarioRepository
      .buscarTodos(opcionesRepo)
      .then(({ items, total }) => {
        // 5. Estructuramos la respuesta final
        return {
          items,
          paginacion: {
            total,
            pagina: parsedPagina,
            limite: parsedLimite,
            offset,
            totalPaginas: Math.ceil(total / parsedLimite),
          },
        };
      });
  }

  /**
   * Busca un usuario por su ID.
   * @param {string} id - El ID del usuario a buscar.
   * @returns {Promise<Usuario>} El usuario encontrado.
   */
  buscarUsuarioPorId(id) {
    return this.usuarioRepository.buscarUsuario(id);
  }

  /**
   * Busca las notificaciones de un usuario, validando que el usuario exista primero.
   * @param {string} idUsuario - El ID del usuario.
   * @param {object} filtros - Query params para filtrar y paginar notificaciones.
   * @returns {Promise<{ items: Notificacion[], paginacion: object }>}
   */
  listarNotificacionesDeUsuario(idUsuario, filtros) {
    // Validamos que el usuario exista primero
    return this.buscarUsuarioPorId(idUsuario).then(() => {
      // Pasamos los filtros directamente al servicio de notificaciones.
      return this.notificacionService.listarPorUsuario(idUsuario, filtros);
    });
  }
}
