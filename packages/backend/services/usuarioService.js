export class UsuarioService {
  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }

  async crear(usuarioDTO) {
    // Lógica para crear usuario
    return await this.usuarioRepository.crear(usuarioDTO);
  }

  async buscarPorId(id) {
    return await this.usuarioRepository.buscarUsuario(id);
  }

  async buscarTodos() {
    return await this.usuarioRepository.buscarTodos();
  }
}