import { Usuario } from "../models/entities/Usuario.js";
import bcrypt from "bcrypt";
import { CredencialesInvalidas } from "../errors/CredencialesInvalidas.js";

export class UsuarioService {
  constructor(usuarioRepository, notificacionService) {
    this.usuarioRepository = usuarioRepository;
    this.notificacionService = notificacionService;
  }

  async login(email, passwordPlano) {
    const usuario = await this.usuarioRepository.buscarPorEmail(email);

    if (!usuario) {
      throw new CredencialesInvalidas("No existe un usuario registrado con ese email.");
    }

    const coincide = await bcrypt.compare(passwordPlano, usuario.password);

    if (!coincide) {
      throw new CredencialesInvalidas("Contraseña incorrecta.");
    }

    return usuario;
  }

  crear(usuarioDto) {
    const saltRounds = 10;
    return this.usuarioRepository
      .chequeoRegistro(usuarioDto.email, usuarioDto.telefono)
      .then(() => bcrypt.hash(usuarioDto.password, saltRounds))
      .then((hashedPassword) => {
        const nuevoUsuario = new Usuario(
          null,
          usuarioDto.nombre,
          usuarioDto.email,
          usuarioDto.telefono,
          usuarioDto.tipo,
          hashedPassword,
          new Date(),
        );
        return this.usuarioRepository.crear(nuevoUsuario);
      });
  }

  async buscarTodos(params = {}) {
    const {
      pagina = 1,
      limite = 10,
      sortBy = "nombre",
      sortOrder = "asc",
    } = params;

    const parsedPagina = Number(pagina) || 1;
    const parsedLimite = Number(limite) || 10;
    const offset = (parsedPagina - 1) * parsedLimite;

    const opcionesRepo = {
      limite: parsedLimite,
      offset,
      sortBy,
      sortOrder,
    };

    return await this.usuarioRepository
      .buscarTodos(opcionesRepo)
      .then(({ items, total }) => {
        return {
          items,
          paginacion: {
            total,
            pagina: parsedPagina,
            limite: parsedLimite,
            offset,
            totalPaginas: Math.ceil(total / parsedLimite),
          },
        };
      });
  }

  buscarUsuarioPorId(id) {
    return this.usuarioRepository.buscarUsuario(id);
  }

  listarNotificacionesDeUsuario(idUsuario, filtros) {
    return this.buscarUsuarioPorId(idUsuario).then(() => {
      return this.notificacionService.listarPorUsuario(idUsuario, filtros);
    });
  }
}