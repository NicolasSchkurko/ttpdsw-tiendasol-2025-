import express from "express";
import request from "supertest";
import pedidoRoutes from "../routes/pedidoRoutes.js";
import usuarioRoutes from "../routes/usuarioRoutes.js";

//simula el logger
jest.mock("../middlewares/loggerMiddleware.js", () => ({
  loggerMiddleware: jest.fn((req, res, next) => {
    req.loggerCalled = true;
    next();
  }),
}));

//simula el errorHandler
jest.mock("../middlewares/resourceErrorHandler.js", () => ({
  comercioErrorHandler: jest.fn((err, req, res, next) => {
    res.status(500).json({ error: "Middleware capturó el error" });
  }),
}));

describe("resourceRoutes", () => {
  let app;
  let mockPedidoController;
  let mockUsuarioController;

  beforeEach(() => {
    mockPedidoController = {
      buscarTodos: jest.fn((req, res) => res.status(200).json([])),
      consultar: jest.fn((req, res) =>
        res.status(200).json({ id: req.params.id }),
      ),
      cancelar: jest.fn((req, res) =>
        res.status(200).json({ cancelado: true }),
      ),
      crear: jest.fn((req, res) => res.status(201).json({ creado: true })),
      enviar: jest.fn((req, res) => res.status(200).json({ enviado: true })),
    };

    mockUsuarioController = {
      buscarPedidosPorUsuarioId: jest.fn((req, res) =>
        res.status(200).json({ usuarioId: req.params.usuarioId }),
      ),
    };

    app = express();
    app.use(express.json());
    app.use(pedidoRoutes(mockPedidoController));
    app.use(usuarioRoutes(mockUsuarioController));
  });

  // --- Tests para Rutas de Pedidos ---
  test("GET /pedidos llama a buscarTodos", async () => {
    const res = await request(app).get("/pedidos");
    expect(mockPedidoController.buscarTodos).toHaveBeenCalled();
    expect(res.status).toBe(200);
  });

  test("GET /pedidos/:id llama a consultar", async () => {
    const res = await request(app).get("/pedidos/123");
    expect(mockPedidoController.consultar).toHaveBeenCalled();
    expect(res.status).toBe(200);
  });

  test("POST /pedidos/:id/cancelar llama a cancelar", async () => {
    const res = await request(app)
      .post("/pedidos/123/cancelar")
      .send({ motivo: "Cambio de opinión" });
    expect(mockPedidoController.cancelar).toHaveBeenCalled();
    expect(res.status).toBe(200);
  });

  test("POST /pedidos llama a crear", async () => {
    const res = await request(app)
      .post("/pedidos")
      .send({ comprador: {}, itemsPedidos: [] });
    expect(mockPedidoController.crear).toHaveBeenCalled();
    expect(res.status).toBe(201);
  });

  // --- Test para Rutas de Usuarios ---
  test("GET /usuarios/pedidos/:id llama a buscarPedidosPorUsuarioId", async () => {
    const res = await request(app).get("/usuarios/pedidos/1");
    expect(mockUsuarioController.buscarPedidosPorUsuarioId).toHaveBeenCalled();
    expect(res.status).toBe(200);
  });

  // --- Test para Middleware de Errores ---
  test("comercioErrorHandler captura errores", async () => {
    jest
      .spyOn(mockPedidoController, "buscarTodos")
      .mockImplementation((req, res, next) => {
        next(new Error("Falla"));
      });

    const res = await request(app).get("/pedidos");

    expect(res.status).toBe(500);
    expect(res.body.error).toBe("Middleware capturó el error");
  });
});
