import { Usuario } from "../models/entities/Usuario.js";


export class UsuarioService {
  constructor(usuarioRepository, pedidoRepository) {
    this.usuarioRepository = usuarioRepository;
    this.pedidoRepository = pedidoRepository;
  }

  /**
   * Obtiene un DTO y maneja la creación de un usuario.
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Usuario>} El usuario creado.
   */
  async crear(usuarioDto) {
    const nuevoUsuario = new Usuario(
      null, // El ID se asigna en el repositorio.
      usuarioDto.nombre,
      usuarioDto.email,
      usuarioDto.telefono,
      usuarioDto.tipo,
      new Date(), // La fecha de alta es cuando se crea.
    );

    return await this.usuarioRepository.crear(nuevoUsuario);
  }

  /**
   * Devuelve todos los usuarios.
   * @returns {Promise<Usuario[]>} Una lista de todos los usuarios.
   */
  async buscarTodos() {
    return this.usuarioRepository.buscarTodos();
  }

  /**
   * Busca un usuario por su ID.
   * @param {string} id - El ID del usuario a buscar.
   * @returns {Promise<Usuario>} El usuario encontrado.
   */
  async buscarUsuarioPorId(id) {
    return this.usuarioRepository.buscarUsuario(id);
  }

  /**
   * Obtiene el id y busca el historial de pedidos de un usuario.
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Pedido[]>} Una lista de los pedidos del usuario.
   */
  async buscarPedidosPorUsuario(id) {

    // Validar que el usuario existe (el repo ya lanza un error si no lo encuentra).
    await this.usuarioRepository.buscarUsuario(id);

    // Si existe, buscar su historial.
    return this.pedidoRepository.historialUser(id);
  }
}

