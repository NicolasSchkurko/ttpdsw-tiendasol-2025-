import { Usuario } from "../models/entities/Usuario.js";

export class UsuarioService {
  constructor(usuarioRepository, notificacionService) {
    this.usuarioRepository = usuarioRepository;
    this.notificacionService = notificacionService;
  }

  /**
   * Recibe un DTO y maneja la creación de un usuario.
   * @param {object} usuarioDto - DTO con los datos para crear un usuario.
   * @returns {Promise<Usuario>} El usuario creado.
   */
  crear(usuarioDto) {
    return this.usuarioRepository.chequeoRegistro(usuarioDto.email, usuarioDto.telefono)
    .then(()=>{
      const nuevoUsuario = new Usuario(
      null, // El ID se asigna en el repositorio.
      usuarioDto.nombre,
      usuarioDto.email,
      usuarioDto.telefono,
      usuarioDto.tipo,
      new Date(), // La fecha de alta es cuando se crea.
      );
      return this.usuarioRepository.crear(nuevoUsuario)
    })
  
  }

/**
 * Devuelve los usuarios paginados.
 * @param {object} params - Parámetros de paginado.
 * @param {number} params.limit - Cantidad máxima de usuarios.
 * @param {number} params.offset - Desde qué usuario empezar.
 * @returns {Promise<{ items: Usuario[], total: number }>} Un objeto con la lista de usuarios y el total.
 */
  async buscarTodos({ limit, offset }) {
    return await this.usuarioRepository.buscarTodos({ limit, offset });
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
 * @returns {Promise<{ items: Notificacion[], total: number }>}
 */
listarNotificacionesDeUsuario(idUsuario, filtros) {
  return this.buscarUsuarioPorId(idUsuario).then(() => {
    return this.notificacionService.listarPorUsuario(idUsuario, filtros);
  });
}
}
