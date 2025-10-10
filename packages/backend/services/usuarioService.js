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
   * Devuelve todos los usuarios.
   * @returns {Promise<Usuario[]>} Una lista de todos los usuarios.
   */
  buscarTodos() {
    return this.usuarioRepository.buscarTodos();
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
   * @param {object} filtros - Query params para filtrar notificaciones.
   * @returns {Promise<Notificacion[]>} Una lista de notificaciones.
   */
  listarNotificacionesDeUsuario(idUsuario, filtros) {
    // Primero me aseguro que el usuario exista
    return this.buscarUsuarioPorId(idUsuario).then(() => {
      // Si el usuario existe, busco sus notificaciones
      return this.notificacionService.listarPorUsuario(idUsuario, filtros);
    });
  }
}
