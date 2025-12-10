import { ProductoController } from "../../controllers/productoController.js";
import { ErrorDeValidacion } from "../../errors/ErrorDeValidacion.js";

describe("ProductoController", () => {
  let controller;
  let mockService;
  let mockReq;
  let mockRes;
  let mockNext;

  beforeEach(() => {
    mockService = {
      crear: jest.fn(),
      buscarPorId: jest.fn(),
      buscarTodos: jest.fn(),
    };

    controller = new ProductoController(mockService);

    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    mockNext = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("crear: lanza ErrorDeValidacion si el body es inválido", () => {
    mockReq = { body: { titulo: "" } };

    expect(() => controller.crear(mockReq, mockRes, mockNext)).toThrow(
      ErrorDeValidacion,
    );
  });

  test("buscarPorId: devuelve producto si el ID es válido", async () => {
    mockReq = { params: { id: "25" } };

    const productoMock = {
      id: "25",
      titulo: "Laptop Gamer",
      precioUnitario: 1200,
    };

    mockService.buscarPorId.mockResolvedValue(productoMock);

    await controller.buscarPorId(mockReq, mockRes, mockNext);

    expect(mockService.buscarPorId).toHaveBeenCalledWith("25");
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.json).toHaveBeenCalledWith(productoMock);
  });

  test("buscarPorId: lanza ErrorDeValidacion si el ID es inválido", () => {
    mockReq = { params: { id: "" } };

    expect(() => controller.buscarPorId(mockReq, mockRes, mockNext)).toThrow(
      ErrorDeValidacion,
    );
  });

  test("buscarTodos: devuelve lista de productos con filtros", async () => {
    mockReq = {
      query: { categoria: "electronica", pagina: "1", limite: "10" },
    };

    const productosMock = [
      { id: "1", titulo: "Laptop Gamer" },
      { id: "2", titulo: "Mouse Inalámbrico" },
    ];

    mockService.buscarTodos.mockResolvedValue(productosMock);

    await controller.buscarTodos(mockReq, mockRes, mockNext);

    expect(mockService.buscarTodos).toHaveBeenCalledWith(mockReq.query);
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.json).toHaveBeenCalledWith(productosMock);
  });
});
