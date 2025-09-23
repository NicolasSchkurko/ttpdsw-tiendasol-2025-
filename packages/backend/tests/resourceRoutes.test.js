import express from "express";
import request from "supertest";
import pedidoRoutes from "../routes/pedidoRoutes.js";
import usuarioRoutes from "../routes/usuarioRoutes.js";

//simula el logger sin imprimir en consola
jest.mock("../middlewares/loggerMiddleware.js", () => ({
  loggerMiddleware: jest.fn((req, res, next) => {
    req.loggerCalled = true;
    next();
  }),
}));

//simula el errorHandler para interceptar errores y verificar que responde correctamente
jest.mock("../middlewares/resourceErrorHandler.js", () => ({
  comercioErrorHandler: jest.fn((err, req, res, next) => {
    res.status(500).json({ error: "Middleware capturó el error" });
  }),
}));

describe("resourceRoutes", () => {
  let app;
  let mockControllerPedidos;
  let mockControllerUsuarios;

  beforeEach(() => {
    mockControllerPedidos = {
      buscarTodos: jest.fn((req, res) => res.status(200).json([])),
      consultar: jest.fn((req, res) =>
        res.status(200).json({ id: req.params.id }),
      ),
      cancelar: jest.fn((req, res) =>
        res.status(200).json({ cancelado: true }),
      ),
      crear: jest.fn((req, res) => res.status(201).json({ creado: true })),
    };

    mockControllerUsuarios = {
      buscarPorUsuarioId: jest.fn((req, res) =>
        res.status(200).json({ usuarioId: req.params.usuarioId }),
      ),
    };

    app = express();
    app.use(express.json());
    app.use(pedidoRoutes(() => mockControllerPedidos)); //inyecta el controlador simulado
    app.use(usuarioRoutes(() => mockControllerUsuarios)); //inyecta el controlador simulado
  });

  //cada test verifica que la ruta llama al metodo esperado del controlador y tiene el status correspondiente
  test("GET /pedidos llama a buscarTodos", async () => {
    const res = await request(app).get("/pedidos");
    expect(mockControllerPedidos.buscarTodos).toHaveBeenCalled();
    expect(res.status).toBe(200);
  });

  test("GET /pedidos/:id llama a consultar", async () => {
    const res = await request(app).get("/pedidos/123");
    expect(mockControllerPedidos.consultar).toHaveBeenCalled();
    expect(res.status).toBe(200);
  });

  test("GET /usuarios/pedidos/u1 llama a buscarPorUsuarioId", async () => {
    const res = await request(app).get("/usuarios/pedidos/1");
    expect(mockControllerUsuarios.buscarPorUsuarioId).toHaveBeenCalled();
    expect(res.status).toBe(200);
  });

  test("POST /pedidos/:id/cancelar llama a cancelar", async () => {
    const res = await request(app)
      .post("/pedidos/123/cancelar")
      .send({ motivo: "Cambio de opinión" });
    expect(mockControllerPedidos.cancelar).toHaveBeenCalled();
    expect(res.status).toBe(200);
  });

  test("POST /pedidos llama a crear", async () => {
    const res = await request(app)
      .post("/pedidos")
      .send({ comprador: {}, itemsPedidos: [] });
    expect(mockControllerPedidos.crear).toHaveBeenCalled();
    expect(res.status).toBe(201);
  });

  //simula un error y verifica que el middleware lo capture y responda correctamente
  test("comercioErrorHandler captura errores", async () => {
    mockControllerPedidos.buscarTodos = (req, res, next) => next(new Error("Falla"));
    const res = await request(app).get("/pedidos");
    expect(res.status).toBe(500);
    expect(res.body.error).toBe("Middleware capturó el error");
  });
});
