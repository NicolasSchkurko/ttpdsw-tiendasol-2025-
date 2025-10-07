import { idSchema, crearUsuarioSchema } from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class UsuarioService {
  constructor(usuarioRepository, pedidoRepository) {
    this.pedidoRepository = pedidoRepository;
    this.usuarioRepository = usuarioRepository;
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
   * @param {string} id - El ID del usuario a buscar.
   * @returns {Promise<Usuario>} El usuario encontrado.
   */
  async buscarPorId(id) {
    const result = idSchema.safeParse(id);
    if (result.error) {
      throw new ErrorDeValidacion("params");
    }
    return this.usuarioRepository.buscarUsuario(result.data);
  }

  /**
   * Devuelve todos los usuarios.
   * @returns {Promise<Usuario[]>} Una lista de todos los usuarios.
   */
  async buscarTodos() {
    return this.usuarioRepository.buscarTodos();
  }

  /**
   * Busca el historial de pedidos para un usuario concreto.
   * @param {string} usuarioId - El ID del usuario a consultar.
   * @returns {Promise<Pedido[]>} Una lista de los pedidos del usuario.
   */
  async buscarListaPedidosPorUsuario(usuarioId) {
    const resultId = idSchema.safeParse(usuarioId);
    if (resultId.error) throw new ErrorDeValidacion("params");

    // 1. Validar que el usuario existe.
    await this.buscarPorId(resultId.data);

    // 2. Si existe, buscar su historial.
    return this.pedidoRepository.historialUser(resultId.data);
  }
}
