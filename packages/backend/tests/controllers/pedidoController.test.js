import { PedidoController } from "../../controllers/pedidoController.js";
import { ErrorDeValidacion } from "../../errors/ErrorDeValidacion.js";

// Mock de schemas
jest.mock("../../schemas/requestSchemas.js", () => ({
  crearPedidoSchema: {
    safeParse: jest.fn(),
  },
  cancelarPedidoSchema: {
    safeParse: jest.fn(),
  },
  enviarPedidoSchema: {
    safeParse: jest.fn(),
  },
  idSchema: {
    safeParse: jest.fn(),
  },
}));

import {
  crearPedidoSchema,
  cancelarPedidoSchema,
  enviarPedidoSchema,
  idSchema,
} from "../../schemas/requestSchemas.js";


describe("PedidoController", () => {
  let controller;
  let mockService;
  let req, res, next;

  beforeEach(() => {
    mockService = {
      crear: jest.fn(),
      cancelar: jest.fn(),
      enviar: jest.fn(),
      consultar: jest.fn(),
      buscarTodos: jest.fn(),
    };

    controller = new PedidoController(mockService);

    req = { body: {}, params: {}, query: {} };
    res = {
      status: jest.fn(() => res),
      json: jest.fn(),
    };
    next = jest.fn();
  });

  test("crear valida body y llama al servicio", async () => {
    const pedidoMock = { id: "101" };
    crearPedidoSchema.safeParse.mockReturnValue({ data: {}, error: null });
    mockService.crear.mockResolvedValue(pedidoMock);

    await controller.crear(req, res, next);

    expect(mockService.crear).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      message: "Pedido creado exitosamente.",
      pedidoId: "101",
    });
  });

  test("crear lanza ErrorDeValidacion si body es inválido", () => {
    crearPedidoSchema.safeParse.mockReturnValue({
      error: { errors: ["invalid"] },
    });

    expect(() => controller.crear(req, res, next)).toThrow(ErrorDeValidacion);
  });

  test("cancelar valida params y body y llama al servicio", async () => {
    const pedidoCancelado = { id: "123", estadoPedido: "CANCELADO" };
    idSchema.safeParse.mockReturnValue({ data: { id: "123" }, error: null });
    cancelarPedidoSchema.safeParse.mockReturnValue({ data: {}, error: null });
    mockService.cancelar.mockResolvedValue(pedidoCancelado);

    await controller.cancelar(req, res, next);

    expect(mockService.cancelar).toHaveBeenCalledWith("123", {});
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      message: "Pedido cancelado exitosamente.",
      pedidoId: "123",
      nuevoEstado: "CANCELADO",
    });
  });

  test("enviar valida params y body y llama al servicio", async () => {
    const pedidoEnviado = { id: "123", estadoPedido: "ENVIADO" };
    idSchema.safeParse.mockReturnValue({ data: { id: "123" }, error: null });
    enviarPedidoSchema.safeParse.mockReturnValue({
      data: { usuarioId: "1" },
      error: null,
    });
    mockService.enviar.mockResolvedValue(pedidoEnviado);

    await controller.enviar(req, res, next);

    expect(mockService.enviar).toHaveBeenCalledWith("123", "1");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      message: "Pedido enviado exitosamente.",
      pedidoId: "123",
      nuevoEstado: "ENVIADO",
    });
  });

  test("consultar valida params y llama al servicio", async () => {
    const pedidoMock = { id: "123" };
    idSchema.safeParse.mockReturnValue({ data: { id: "123" }, error: null });
    mockService.consultar.mockResolvedValue(pedidoMock);

    await controller.consultar(req, res, next);

    expect(mockService.consultar).toHaveBeenCalledWith("123");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(pedidoMock);
  });

  test("buscarTodos llama al servicio con query", async () => {
    const pedidos = [{ id: "1" }, { id: "2" }];
    req.query = { usuarioId: "1", estado: "PENDIENTE" };
    mockService.buscarTodos.mockResolvedValue(pedidos);

    await controller.buscarTodos(req, res, next);

    expect(mockService.buscarTodos).toHaveBeenCalledWith(req.query);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(pedidos);
  });
});
