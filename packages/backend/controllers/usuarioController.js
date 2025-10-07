export class UsuarioController {
  constructor(usuarioService) {
    this.usuarioService = usuarioService;
  }

  crear(req, res, next) {
    this.usuarioService
      .crear(req)
      .then((usuarioCreado) => {
        res.status(201).json({
          message: "Usuario creado correctamente.",
          usuarioId: usuarioCreado.id,
        });
      })
      .catch(next);
  }

  buscarTodos(_, res, next) {
    this.usuarioService
      .buscarTodos()
      .then((usuarios) => {
        res.status(200).json(usuarios);
      })
      .catch(next);
  }

  buscarPorId(req, res, next) {
    this.usuarioService
      .buscarPorId(req)
      .then((usuario) => {
        res.status(200).json(usuario);
      })
      .catch(next);
  }

  buscarPedidosPorUsuario(req, res, next) {
    this.usuarioService
      .buscarPedidosPorUsuario(req)
      .then((pedidos) => {
        res.status(200).json(pedidos);
      })
      .catch(next);
  }
}

