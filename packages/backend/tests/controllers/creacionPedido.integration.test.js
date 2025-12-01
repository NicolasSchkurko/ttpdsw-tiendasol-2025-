import express from "express";
import request from "supertest";
import pedidoRoutes from "../../routes/pedidoRoutes.js";
import { PedidoController } from "../../controllers/pedidoController.js";
import { comercioErrorHandler } from "../../middlewares/resourceErrorHandler.js";
import { PedidoService } from "../../services/pedidoService.js";
import { UsuarioService } from "../../services/usuarioService.js";
import { ProductoService } from "../../services/productoService.js";

describe("Pedido routes (integration)", () => {
  let app;
  let mockPedidoRepository;
  let mockUsuarioRepository;
  let mockProductoRepository;
  let mockNotificacionService;
  let usuarioService;
  let productoService;
  let pedidoService;

  beforeEach(() => {
    mockPedidoRepository = {
      crear: jest.fn(),
      buscarPorId: jest.fn(),
      buscarTodos: jest.fn(),
      eliminar: jest.fn(),
      actualizar: jest.fn(),
    };
    mockUsuarioRepository = {
      buscarUsuario: jest.fn(),
    };
    mockProductoRepository = {
      buscarProducto: jest.fn(),
      actualizar: jest.fn(),
      getPrecioUnitario: jest.fn(),
      actualizarProducto: jest.fn(),
    };
    mockNotificacionService = {
      notificarPedidoCreado: jest.fn().mockResolvedValue(),
    };
    usuarioService = new UsuarioService(mockUsuarioRepository);
    productoService = new ProductoService(mockProductoRepository, usuarioService);
    pedidoService = new PedidoService(mockPedidoRepository, usuarioService, productoService, mockNotificacionService );
    const controller = new PedidoController(pedidoService);

    app = express();
    app.use(express.json());
    app.use("/api", pedidoRoutes(controller));
    app.use(comercioErrorHandler);
  });

  test("POST /api/pedidos — crea pedido y responde 201", async () => {
    const pedidoDto = {
      compradorId: 1,
      items: [
        {
          productoId: 10,
          cantidad: 2,
          precioUnitario: 100,
          precioTotal: 200,
        },
      ],
      total: 200,
      moneda: "PESO_ARG",
      direccionDeEntrega: {
        calle: "Falsa",
        altura: "123",
        piso: "1",
        departamento: "A",
        codigoPostal: "1714",
        ciudad: "Ituzaingo",
        provincia: "Buenos Aires",
        pais: "Argentina",
      },
      estadoPedido: "PENDIENTE",
      fechaCreacion: new Date(),
    };
    // Mock usuario y producto válidos

    // Mock usuario válido
    mockUsuarioRepository.buscarUsuario.mockResolvedValue({ id: 1, nombre: "Comprador Test", tipo: "comprador" });

    // Mock producto válido con vendedor, stock y precio
    mockProductoRepository.buscarProducto.mockResolvedValue({
      id: 10,
      titulo: "Producto Test",
      descripcion: "desc",
      stock: 10,
      disponible: true,
      vendedor: { id: 2, toJSON() { return 2; } },
      precioUnitario: 100,
      categorias: ["cat"],
      moneda: "PESO_ARG",
      fotos: [],
      toJSON() { return { ...this, vendedor: this.vendedor.id }; },
    });
    mockProductoRepository.getPrecioUnitario.mockResolvedValue(100);

    mockPedidoRepository.crear.mockResolvedValue({
      id: "99",
      ...pedidoDto,
      itemsPedidos: pedidoDto.items.map((item) => ({ ...item, productoId: item.productoId })),
      vendedorId: 2,
      compradorId: 1,
      total: pedidoDto.total,
      direccionDeEntrega: pedidoDto.direccionDeEntrega,
    });

    const res = await request(app).post("/api/pedidos").send(pedidoDto);

    expect(mockPedidoRepository.crear).toHaveBeenCalled();
    expect(mockNotificacionService.notificarPedidoCreado).toHaveBeenCalled();
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("message");
    expect(res.body).toHaveProperty("pedidoId");
  });

  test("POST /api/pedidos — body inválido devuelve 400", async () => {
    const res = await request(app).post("/api/pedidos").send({});
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("message");
    expect(res.body.message).toMatch(/body/);
  });
});
