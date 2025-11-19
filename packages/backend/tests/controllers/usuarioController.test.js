import { UsuarioController } from "../../controllers/usuarioController.js";
import { ErrorDeValidacion } from "../../errors/ErrorDeValidacion.js";
import { UsuarioNoExiste } from "../../errors/UsuarioNoExiste.js";

describe("UsuarioController", () => {
  let controller;
  let mockService;
  let mockReq;
  let mockRes;
  let mockNext;

  beforeEach(() => {
    mockService = {
      crear: jest.fn(),
      buscarTodos: jest.fn(),
      buscarUsuarioPorId: jest.fn(),
      listarNotificacionesDeUsuario: jest.fn(),
    };

    controller = new UsuarioController(mockService);

    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    mockNext = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("crear: crea un usuario y responde con 201", async () => {
    const usuarioDto = {
      nombre: "Brisa",
      email: "ventisca@xd.com",
      telefono: "1122334455",
      tipo: "comprador",
    };

    mockReq = { body: usuarioDto };

    mockService.crear.mockResolvedValue({ id: "10", ...usuarioDto });

    await controller.crear(mockReq, mockRes, mockNext);

    expect(mockService.crear).toHaveBeenCalledWith(usuarioDto);
    expect(mockRes.status).toHaveBeenCalledWith(201);
    expect(mockRes.json).toHaveBeenCalledWith({
      message: "Usuario creado correctamente.",
      usuarioId: "10",
    });
  });

  test("buscarTodos: devuelve lista de usuarios con 200", async () => {
    const usuariosMock = [
      { id: "1", nombre: "Brisa" },
      { id: "2", nombre: "Ana" },
    ];

    mockReq = {};

    mockService.buscarTodos.mockResolvedValue(usuariosMock);

    await controller.buscarTodos(mockReq, mockRes, mockNext);

    expect(mockService.buscarTodos).toHaveBeenCalled();
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.json).toHaveBeenCalledWith(usuariosMock);
  });

  test("buscarPorId: devuelve usuario si existe", async () => {
    mockReq = { params: { id: "1" } };

    const usuarioMock = { id: "1", nombre: "Brisa" };

    mockService.buscarUsuarioPorId.mockResolvedValue(usuarioMock);

    await controller.buscarPorId(mockReq, mockRes, mockNext);

    expect(mockService.buscarUsuarioPorId).toHaveBeenCalledWith("1");
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.json).toHaveBeenCalledWith(usuarioMock);
  });

  test("buscarPorId: lanza ErrorDeValidacion si el ID es inválido", async () => {
    mockReq = { params: { id: "" } };

    await expect(() =>
      controller.buscarPorId(mockReq, mockRes, mockNext),
    ).toThrow(ErrorDeValidacion);
  });

  test("listarNotificaciones: devuelve notificaciones si el usuario existe", async () => {
    mockReq = {
      params: { id: "1" },
      query: { estado: "no-leida" },
    };

    const notificacionesMock = [{ id: "1", mensaje: "Tu pedido fue enviado" }];

    mockService.listarNotificacionesDeUsuario.mockResolvedValue(
      notificacionesMock,
    );

    await controller.listarNotificaciones(mockReq, mockRes, mockNext);

    expect(mockService.listarNotificacionesDeUsuario).toHaveBeenCalledWith(
      "1",
      { estado: "no-leida" },
    );
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.json).toHaveBeenCalledWith(notificacionesMock);
  });
});
