import { UsuarioService } from "../../services/usuarioService.js";
import { UsuarioNoExiste } from "../../errors/UsuarioNoExiste.js";

describe("UsuarioService", () => {
  let service;
  let mockRepository;
  let mockNotificacionService;

  beforeEach(() => {
    mockRepository = {
      crear: jest.fn(),
      buscarTodos: jest.fn(),
      buscarUsuario: jest.fn(),
    };

    mockNotificacionService = {
      listarPorUsuario: jest.fn(),
    };

    service = new UsuarioService(mockRepository, mockNotificacionService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("crear: crea un usuario y devuelve el objeto creado", async () => {
    const usuarioDto = {
      nombre: "a",
      email: "a@a.com",
      telefono: "1122334455",
      tipo: "comprador",
    };

    const usuarioCreadoMock = {
      id: "10",
      ...usuarioDto,
      fechaAlta: new Date(),
    };

    mockRepository.crear.mockResolvedValue(usuarioCreadoMock);

    const result = await service.crear(usuarioDto);

    expect(mockRepository.crear).toHaveBeenCalled();
    expect(result).toEqual(expect.objectContaining({ id: "10", nombre: "a" }));
  });

  test("buscarTodos: devuelve lista de usuarios", async () => {
    const usuariosMock = [
      { id: "1", nombre: "a" },
      { id: "2", nombre: "e" },
    ];

    mockRepository.buscarTodos.mockResolvedValue(usuariosMock);

    const result = await service.buscarTodos();

    expect(mockRepository.buscarTodos).toHaveBeenCalled();
    expect(result).toHaveLength(2);
    expect(result[0].nombre).toBe("a");
  });

  test("buscarUsuarioPorId: devuelve usuario si existe", async () => {
    const usuarioMock = {
      id: "1",
      nombre: "a",
      email: "a@a.com",
      tipo: "comprador",
    };

    mockRepository.buscarUsuario.mockResolvedValue(usuarioMock);

    const result = await service.buscarUsuarioPorId("1");

    expect(mockRepository.buscarUsuario).toHaveBeenCalledWith("1");
    expect(result.nombre).toBe("a");
  });

  test("buscarUsuarioPorId: lanza error si no existe", async () => {
    mockRepository.buscarUsuario.mockRejectedValue(new UsuarioNoExiste("999"));

    await expect(service.buscarUsuarioPorId("999")).rejects.toThrow(
      UsuarioNoExiste,
    );
  });

  test("listarNotificacionesDeUsuario: devuelve notificaciones si el usuario existe", async () => {
    const usuarioMock = { id: "1", nombre: "a" };
    const notificacionesMock = [
      { id: "1", mensaje: "Tu pedido fue enviado" },
      { id: "2", mensaje: "Nuevo producto disponible" },
    ];

    mockRepository.buscarUsuario.mockResolvedValue(usuarioMock);
    mockNotificacionService.listarPorUsuario.mockResolvedValue(
      notificacionesMock,
    );

    const result = await service.listarNotificacionesDeUsuario("1", {
      estado: "no-leida",
    });

    expect(mockRepository.buscarUsuario).toHaveBeenCalledWith("1");
    expect(mockNotificacionService.listarPorUsuario).toHaveBeenCalledWith("1", {
      estado: "no-leida",
    });
    expect(result).toHaveLength(2);
    expect(result[0].mensaje).toContain("pedido");
  });
});
