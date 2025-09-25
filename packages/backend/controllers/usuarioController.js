export class UsuarioController {
  constructor(usuarioService) {
    this.usuarioService = usuarioService;
  }
//TODO esto habria que pasarselo al error handler.
  async crear(req, res) {
    try {
      const usuario = await this.usuarioService.crear(req.body);
      res.status(201).json(usuario);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async buscarPorId(req, res) {
    try {
      const usuario = await this.usuarioService.buscarPorId(req.params.id);
      res.json(usuario);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async buscarTodos(req, res) {
    try {
      const usuarios = await this.usuarioService.buscarTodos();
      res.json(usuarios);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}