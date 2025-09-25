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
  let mockController;

  beforeEach(() => {
    mockController = {
      buscarTodos: jest.fn((req, res) => res.status(200).json([])),
      consultar: jest.fn((req, res) =>
        res.status(200).json({ id: req.params.id }),
      ),
      cancelar: jest.fn((req, res) =>
        res.status(200).json({ cancelado: true }),
      ),
      crear: jest.fn((req, res) => res.status(201).json({ creado: true })),
      buscarPorUsuarioId: jest.fn((req, res) =>
        res.status(200).json({ usuarioId: req.params.usuarioId }),
      ),
      enviar: jest.fn((req, res) => res.status(200).json({ enviado: true })),
    };

    app = express();
    app.use(express.json());

    app.use(pedidoRoutes(mockController));
    app.use(usuarioRoutes(mockController));
  });

  //cada test verifica que la ruta llama al metodo esperado del controlador y tiene el status correspondiente
  test("GET /pedidos llama a buscarTodos", async () => {
    const res = await request(app).get("/pedidos");
    expect(mockController.buscarTodos).toHaveBeenCalled();
    expect(res.status).toBe(200);
  });

  test("GET /pedidos/:id llama a consultar", async () => {
    const res = await request(app).get("/pedidos/123");
    expect(mockController.consultar).toHaveBeenCalled();
    expect(res.status).toBe(200);
  });

  /*test("GET /usuarios/pedidos/1 llama a buscarPorUsuarioId", async () => {
    const res = await request(app).get("/usuarios/pedidos/1");
    expect(mockController.buscarPorUsuarioId).toHaveBeenCalled();
    expect(res.status).toBe(200);
  });
  */
  test("POST /pedidos/:id/cancelar llama a cancelar", async () => {
    const res = await request(app)
      .post("/pedidos/123/cancelar")
      .send({ motivo: "Cambio de opinión" });
    expect(mockController.cancelar).toHaveBeenCalled();
    expect(res.status).toBe(200);
  });

  test("POST /pedidos llama a crear", async () => {
    const res = await request(app)
      .post("/pedidos")
      .send({ comprador: {}, itemsPedidos: [] });
    expect(mockController.crear).toHaveBeenCalled();
    expect(res.status).toBe(201);
  });

  //simula un error y verifica que el middleware lo capture y responda correctamente
  test("comercioErrorHandler captura errores", async () => {
    jest
      .spyOn(mockController, "buscarTodos")
      .mockImplementation((req, res, next) => {
        next(new Error("Falla"));
      }); //esto permite cambiar la implementación del mock para este test

    const res = await request(app).get("/pedidos");

    expect(res.status).toBe(500);
    expect(res.body.error).toBe("Middleware capturó el error");
  });
});
