import request from "supertest";
import express from "express";
import usuarioRoutes from "../../routes/usuarioRoutes.js";

describe("usuarioRoutes", () => {
  let app;
  let usuarioController;

  beforeEach(() => {
    usuarioController = {
      buscarTodos: jest.fn((_req, res) =>
        res.status(200).json([{ id: "1", nombre: "Juan Perez" }]),
      ),
      buscarPorId: jest.fn((req, res) =>
        res.status(200).json({ id: req.params.id, nombre: "Juan Perez" }),
      ),
      crear: jest.fn((req, res) =>
        res
          .status(201)
          .json({ message: "Usuario creado correctamente.", usuarioId: "99" }),
      ),
      listarNotificaciones: jest.fn((_req, res) =>
        res
          .status(200)
          .json([{ id: "1", mensaje: "Bienvenido", leida: false }]),
      ),
    };

    app = express();
    app.use(express.json());
    app.use(usuarioRoutes(usuarioController));
  });

  test("GET /usuarios devuelve lista de usuarios", async () => {
    const res = await request(app).get("/usuarios");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toHaveProperty("id", "1");
    expect(usuarioController.buscarTodos).toHaveBeenCalled();
  });

  test("GET /usuarios/:id devuelve un usuario por ID", async () => {
    const res = await request(app).get("/usuarios/123");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("id", "123");
    expect(usuarioController.buscarPorId).toHaveBeenCalled();
  });

  test("POST /usuarios crea un nuevo usuario", async () => {
    const nuevoUsuario = {
      nombre: "Raton Perez",
      email: "raton.perez@moneda.com",
      telefono: "1122334455",
      tipo: "comprador",
    };

    const res = await request(app).post("/usuarios").send(nuevoUsuario);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("usuarioId", "99");
    expect(usuarioController.crear).toHaveBeenCalled();
  });

  test("GET /usuarios/:id/notificaciones devuelve notificaciones del usuario", async () => {
    const res = await request(app).get(
      "/usuarios/123/notificaciones?estado=no-leida",
    );

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toHaveProperty("id", "1");
    expect(usuarioController.listarNotificaciones).toHaveBeenCalled();
  });
});
