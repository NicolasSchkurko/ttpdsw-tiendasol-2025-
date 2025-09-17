import express from "express";
import request from "supertest";
import resourceRoutes from "../routes/resourceRoutes.js";

//simula el logger sin imprimir en consola
jest.mock("../middlewares/loggerMiddleware.js", () => ({
  loggerMiddleware: jest.fn((req, res, next) => {
    req.loggerCalled = true;
    next();
  })
}));

//simula el errorHandler para interceptar errores y verificar que responde correctamente
jest.mock("../middlewares/resourceErrorHandler.js", () => ({
  comercioErrorHandler: jest.fn((err, req, res, next) => {
    res.status(500).json({ error: "Middleware capturó el error" });
  })
}));

describe("resourceRoutes", () => {
  let app;
  let mockController;

  beforeEach(() => {
    mockController = {
      buscarTodos: jest.fn((req, res) => res.status(200).json([])),
      consultar: jest.fn((req, res) => res.status(200).json({ id: req.params.id })),
      buscarPorUsuarioId: jest.fn((req, res) => res.status(200).json([])),
      cancelar: jest.fn((req, res) => res.status(200).json({ cancelado: true })),
      crear: jest.fn((req, res) => res.status(201).json({ creado: true }))
    };

    app = express();
    app.use(express.json());
    app.use(resourceRoutes(() => mockController)); //inyecta el controlador simulado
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

  test("GET /pedidos/usuario/:usuarioId llama a buscarPorUsuarioId", async () => {
  const res = await request(app).get("/pedidos/usuario/u1");
  expect(mockController.buscarPorUsuarioId).toHaveBeenCalled();
  expect(res.status).toBe(200);
});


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
    mockController.buscarTodos = (req, res, next) => next(new Error("Falla"));
    const res = await request(app).get("/pedidos");
    expect(res.status).toBe(500);
    expect(res.body.error).toBe("Middleware capturó el error");
  });
});