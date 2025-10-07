import { Usuario } from "../models/entities/Usuario.js";
import {
  idParamSchema,
  crearUsuarioSchema,
} from "../schemas/requestSchemas.js";
import { ErrorDeValidacion } from "../errors/ErrorDeValidacion.js";

export class UsuarioService {
  constructor(usuarioRepository, pedidoRepository) {
    this.usuarioRepository = usuarioRepository;
    this.pedidoRepository = pedidoRepository;
  }

  /**
   * Valida los datos de la request, crea un DTO y maneja la creación de un usuario.
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Usuario>} El usuario creado.
   */
  async crear(req) {
    const result = crearUsuarioSchema.safeParse(req.body);
    if (result.error) {
      throw new ErrorDeValidacion("body", result.error.errors);
    }

    const usuarioDto = result.data;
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
   * Valida el ID de la request y busca un usuario.
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Usuario>} El usuario encontrado.
   */
  async buscarPorId(req) {
    const resultParams = idParamSchema.safeParse(req.params);
    if (resultParams.error) {
      throw new ErrorDeValidacion("params", resultParams.error.errors);
    }

    const { id } = resultParams.data;
    return this.usuarioRepository.buscarUsuario(id);
  }

  /**
   * Busca un usuario por su ID. Diseñado para ser llamado por otros servicios.
   * @param {string} id - El ID del usuario a buscar.
   * @returns {Promise<Usuario>} El usuario encontrado.
   */
  async buscarUsuarioPorId(id) {
    // La validación con Zod no es necesaria aquí, ya que se confía en la llamada interna.
    // El repositorio ya se encarga de lanzar un error si el usuario no existe.
    return this.usuarioRepository.buscarUsuario(id);
  }

  /**
   * Valida el ID de la request y busca el historial de pedidos de un usuario.
   * @param {object} req - El objeto de la request de Express.
   * @returns {Promise<Pedido[]>} Una lista de los pedidos del usuario.
   */
  async buscarListaPedidosPorUsuario(req) {
    const resultParams = idParamSchema.safeParse(req.params);
    if (resultParams.error) {
      throw new ErrorDeValidacion("params", resultParams.error.errors);
    }
    
    const { id } = resultParams.data;

    // Validar que el usuario existe (el repo ya lanza un error si no lo encuentra).
    await this.usuarioRepository.buscarUsuario(id);

    // Si existe, buscar su historial.
    return this.pedidoRepository.historialUser(id);
  }
}

