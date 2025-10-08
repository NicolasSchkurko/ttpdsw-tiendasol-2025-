import express from "express";
import request from "supertest";
import pedidoRoutes from "../../routes/pedidoRoutes.js";

//Para no imprimir los console logs durante las pruebas
jest.spyOn(console, "error").mockImplementation(() => {});

describe("pedidoRoutes", () => {
  let app;
  let mockController;

  beforeEach(() => {
    mockController = {
      buscarTodos: jest.fn((req, res) => res.status(200).json([{ id: "1" }])),
      consultar: jest.fn((req, res) =>
        res.status(200).json({ id: req.params.id }),
      ),
      crear: jest.fn((_req, res) =>
        res
          .status(201)
          .json({ message: "Pedido creado exitosamente.", pedidoId: "101" }),
      ),
      cancelar: jest.fn((_req, res) =>
        res
          .status(200)
          .json({
            message: "Pedido cancelado exitosamente.",
            pedidoId: "123",
            nuevoEstado: "CANCELADO",
          }),
      ),
      enviar: jest.fn((_req, res) =>
        res
          .status(200)
          .json({
            message: "Pedido enviado exitosamente.",
            pedidoId: "123",
            nuevoEstado: "ENVIADO",
          }),
      ),
    };

    app = express();
    app.use(express.json());
    app.use(pedidoRoutes(mockController));
  });

  test("GET /pedidos llama a buscarTodos", async () => {
    const res = await request(app).get("/pedidos");
    expect(mockController.buscarTodos).toHaveBeenCalled();
    expect(res.status).toBe(200);
    expect(res.body).toEqual([{ id: "1" }]);
  });

  test("GET /pedidos/:id llama a consultar", async () => {
    const res = await request(app).get("/pedidos/123");
    expect(mockController.consultar).toHaveBeenCalled();
    expect(res.status).toBe(200);
    expect(res.body.id).toBe("123");
  });

  test("POST /pedidos llama a crear", async () => {
    const res = await request(app)
      .post("/pedidos")
      .send({
        compradorId: "2",
        items: [{ productoId: "1", cantidad: 1 }],
        moneda: "ARG",
        direccionDeEntrega: {
          calle: "Av. Siempre Viva",
          altura: "742",
          ciudad: "Springfield",
          provincia: "Buenos Aires",
          pais: "Argentina",
        },
      });
    expect(mockController.crear).toHaveBeenCalled();
    expect(res.status).toBe(201);
    expect(res.body.pedidoId).toBe("101");
  });

  test("POST /pedidos/:id/cancelar llama a cancelar", async () => {
    const res = await request(app)
      .post("/pedidos/123/cancelar")
      .send({ usuarioId: "2", motivo: "Cambio de opinión" });
    expect(mockController.cancelar).toHaveBeenCalled();
    expect(res.status).toBe(200);
    expect(res.body.nuevoEstado).toBe("CANCELADO");
  });

  test("POST /pedidos/:id/enviar llama a enviar", async () => {
    const res = await request(app)
      .post("/pedidos/123/enviar")
      .send({ usuarioId: "1" });
    expect(mockController.enviar).toHaveBeenCalled();
    expect(res.status).toBe(200);
    expect(res.body.nuevoEstado).toBe("ENVIADO");
  });

  test("comercioErrorHandler captura errores en POST /pedidos", async () => {
  
    const errorController = {
      buscarTodos: jest.fn(),
      consultar: jest.fn(),
      crear: jest.fn((_req, _res, next) => {
        next(new Error("Error simulado"));
      }),
      cancelar: jest.fn(),
      enviar: jest.fn(),
    };

    const errorApp = express();
    errorApp.use(express.json());
    errorApp.use(pedidoRoutes(errorController));

    const res = await request(errorApp)
      .post("/pedidos")
      .send({
        compradorId: "2",
        items: [{ productoId: "1", cantidad: 1 }],
        moneda: "ARG",
        direccionDeEntrega: {
          calle: "Av. Siempre Viva",
          altura: "742",
          ciudad: "Springfield",
          provincia: "Buenos Aires",
          pais: "Argentina",
        },
      });

    expect(res.status).toBe(500);
    expect(res.body.message).toBe("Ups. Algo sucedió en el servidor.");
  });
});
