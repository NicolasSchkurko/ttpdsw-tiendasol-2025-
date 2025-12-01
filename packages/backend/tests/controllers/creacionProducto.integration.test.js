import express from "express";
import request from "supertest";
import productoRoutes from "../../routes/productoRoutes.js";
import { ProductoController } from "../../controllers/productoController.js";
import { comercioErrorHandler } from "../../middlewares/resourceErrorHandler.js";
import { ProductoService } from "../../services/productoService.js";
import { UsuarioService } from "../../services/usuarioService.js";

describe("Producto routes (integration)", () => {
  let app;
  let mockProductoRepository;
  let mockUsuarioRepository;
  let usuarioService;
  let productoService;

  beforeEach(() => {
    mockProductoRepository = {
      crear: jest.fn(),
      buscarProducto: jest.fn(),
      buscarTodos: jest.fn(),
      eliminar: jest.fn(),
      actualizar: jest.fn(),
    };
    mockUsuarioRepository = {
      buscarUsuario: jest.fn(),
    };
    usuarioService = new UsuarioService(mockUsuarioRepository);
    productoService = new ProductoService(mockProductoRepository, usuarioService);
    const productoController = new ProductoController(productoService);

    app = express();
    app.use(express.json());
    app.use("/api", productoRoutes(productoController));
    app.use(comercioErrorHandler);
  });

  test("POST /api/productos — crea producto y responde 201", async () => {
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
    mockProductoRepository.crear.mockResolvedValue({ id: "25", ...productoDto });
    mockUsuarioRepository.buscarUsuario.mockResolvedValue({ id: 1, nombre: "Vendedor Test", tipo: "vendedor"});

    const res = await request(app).post("/api/productos").send(productoDto);

    expect(mockProductoRepository.crear).toHaveBeenCalledWith(
      expect.objectContaining({ titulo: "Laptop Gamer" })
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