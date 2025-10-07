import { Usuario } from "../models/entities/Usuario.js";

export class UsuarioService {
  constructor(usuarioRepository, pedidoRepository) {
    this.usuarioRepository = usuarioRepository;
    this.pedidoRepository = pedidoRepository; // Necesario para buscar el historial de pedidos
  }

  /**
   * Maneja la creacion de un usuario.
   * @param {object} usuarioDTO - El Data Transfer Object con la información del usuario.
   * @returns {Promise<Usuario>} El usuario creado.
   */
  async crear(usuarioDTO) {
    // Creamos una instancia de la entidad Usuario a partir del DTO.
    const nuevoUsuario = new Usuario(
      null, // El ID se asigna en el repositorio.
      usuarioDTO.nombre,
      usuarioDTO.email,
      usuarioDTO.telefono,
      usuarioDTO.tipo,
      new Date() // La fecha de alta es cuando se crea.
    );

    // Le pasamos la entidad al repositorio para que la guarde.
    return await this.usuarioRepository.crear(nuevoUsuario);
  }

  /**
   * Busca un usuario por su ID.
   * @param {string} id - El ID del usuario.
   * @returns {Promise<Usuario>} El usuario encontrado.
   */
  async buscarUsuario(id) {
    return await this.usuarioRepository.buscarUsuario(id);
  }

  /**
   * Busca todos los usuarios.
   * @returns {Promise<Usuario[]>} Una lista de todos los usuarios.
   */
  async buscarTodos() {
    return await this.usuarioRepository.buscarTodos();
  }

  /**
   * Busca el historial de pedidos para un usuario concreto.
   * @param {string} usuarioId - El ID del usuario a consultar.
   * @returns {Promise<Pedido[]>} Una lista de los pedidos del usuario.
   */
  async buscarPedidosPorUsuario(usuarioId) {
    // 1. Validamos que el usuario realmente exista.
    await this.usuarioRepository.buscarUsuario(usuarioId);

    // 2. Si existe, le pedimos al repositorio de pedidos su historial.
    return this.pedidoRepository.historialUser(usuarioId);
  }
}

