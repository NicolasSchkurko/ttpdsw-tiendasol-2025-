export class UsuarioController {
  constructor(usuarioService) {
    this.usuarioService = usuarioService;
  }

  crear = (req, res, next) => {
    this.usuarioService
      .crear(req.body)
      .then((usuario) => {
        res.status(201).json(usuario);
      })
      .catch(next);
  };

  buscarPorId = (req, res, next) => {
    this.usuarioService
      .buscarPorId(req.params.id)
      .then((usuario) => {
        res.json(usuario);
      })
      .catch(next);
  };

  buscarTodos = (_, res, next) => {
    this.usuarioService
      .buscarTodos()
      .then((usuarios) => {
        res.json(usuarios);
      })
      .catch(next);
  };

  buscarPedidosPorUsuarioId = (req, res, next) => {
    this.usuarioService
      .buscarListaPedidosPorUsuario(req.params.usuarioId)
      .then((listaPedidos) => {
        res.status(200).json(listaPedidos);
      })
      .catch(next);
  };
}

