import express from "express";
import request from "supertest";
import productoRoutes from "../../routes/productoRoutes.js";
import { ProductoController } from "../../controllers/productoController.js";
import { comercioErrorHandler } from "../../middlewares/resourceErrorHandler.js";

describe("Producto routes (integration)", () => {
  let app;
  let mockService;

  beforeEach(() => {
    //mockeo service con los metodos
    mockService = {
      crear: jest.fn(),
      buscarPorId: jest.fn(),
      buscarTodos: jest.fn(),
      eliminar: jest.fn(),
      actualizar: jest.fn(),
    };

    const controller = new ProductoController(mockService);

    app = express();
    app.use(express.json());
    app.use("/api", productoRoutes(controller));
    app.use(comercioErrorHandler); 
  });

  test("POST /api/productos — crea producto y responde 201", async () => {
    //creo producto
    const productoDto = {
      vendedorId: 1,
      titulo: "Laptop Gamer",
      descripcion: "Laptop con procesador i7",
      precioUnitario: 1200,
      moneda: "ARS",
      categorias: ["electronica"],
      stock: 5,
      fotos: [],
      disponible: true,
    };
    //se lo paso al service pa q lo cree
    mockService.crear.mockResolvedValue({ id: "25", ...productoDto });

    const res = await request(app).post("/api/productos").send(productoDto);

    expect(mockService.crear).toHaveBeenCalledWith(
      expect.objectContaining({ titulo: "Laptop Gamer" }),
    );
    expect(res.status).toBe(201);
    expect(res.body).toEqual({
      message: "Producto creado correctamente.",
      productoId: "25",
    });
  });

  test("POST /api/productos — body inválido devuelve 400", async () => {
    const res = await request(app).post("/api/productos").send({});

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("message");
    expect(res.body.message).toMatch(/body/);
  });
});