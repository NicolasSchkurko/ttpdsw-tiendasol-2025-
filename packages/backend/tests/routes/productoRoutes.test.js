import request from "supertest";
import express from "express";
import productoRoutes from "../../routes/productoRoutes.js";

describe("productoRoutes", () => {
  let app;
  let productoController;

  beforeEach(() => {
    productoController = {
      buscarTodos: jest.fn((_req, res) =>
        res.status(200).json([{ id: "1", titulo: "Cartuchera" }]),
      ),
      buscarPorId: jest.fn((req, res) =>
        res
          .status(200)
          .json({ id: req.params.id, titulo: "Cuchillo de Jeff The Killer" }),
      ),
      crear: jest.fn((req, res) =>
        res
          .status(201)
          .json({
            message: "Producto creado correctamente.",
            productoId: "99",
          }),
      ),
    };

    app = express();
    app.use(express.json());
    app.use(productoRoutes(productoController));
  });

  test("GET /productos devuelve lista de productos", async () => {
    const res = await request(app).get("/productos");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toHaveProperty("id", "1");
    expect(productoController.buscarTodos).toHaveBeenCalled();
  });

  test("GET /productos/:id devuelve un producto por ID", async () => {
    const res = await request(app).get("/productos/123");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("id", "123");
    expect(productoController.buscarPorId).toHaveBeenCalled();
  });

  test("POST /productos crea un nuevo producto", async () => {
    const nuevoProducto = {
      vendedorId: "1",
      titulo: "Nuevo Producto",
      descripcion: "si",
      precioUnitario: 100,
      moneda: "ARS",
      categorias: ["tecnología"],
      stock: 10,
      fotos: ["https://example.com/foto.jpg"],
      disponible: true,
    };

    const res = await request(app).post("/productos").send(nuevoProducto);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("productoId", "99");
    expect(productoController.crear).toHaveBeenCalled();
  });
});
