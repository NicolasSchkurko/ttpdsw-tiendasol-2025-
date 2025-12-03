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

  test("buscarPorId: lanza ErrorDeValidacion si el ID es inválido", async () => {
    mockReq = { params: { id: "" } };

    await expect(() =>
      controller.buscarPorId(mockReq, mockRes, mockNext),
    ).toThrow(ErrorDeValidacion);
  });
});
