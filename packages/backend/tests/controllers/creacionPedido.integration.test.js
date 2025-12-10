import express from "express";
import request from "supertest";
import pedidoRoutes from "../../routes/pedidoRoutes.js";
import { PedidoController } from "../../controllers/pedidoController.js";
import { comercioErrorHandler } from "../../middlewares/resourceErrorHandler.js";
import { PedidoService } from "../../services/pedidoService.js";
import { UsuarioService } from "../../services/usuarioService.js";
import { ProductoService } from "../../services/productoService.js";
import { NotificacionService } from "../../services/notificacionService.js";

describe("Pedido routes (integration)", () => {
  let app;
  let mockPedidoRepository;
  let mockUsuarioRepository;
  let mockProductoRepository;
  let usuarioService;
  let productoService;
  let pedidoService;
  let mockNotificacionRepository;
  let notificationService;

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
    mockNotificacionRepository = {
      crear: jest.fn(),
    };

    notificationService = new NotificacionService(mockNotificacionRepository);
    usuarioService = new UsuarioService(mockUsuarioRepository);
    productoService = new ProductoService(mockProductoRepository, usuarioService);
    pedidoService = new PedidoService(mockPedidoRepository, usuarioService, productoService, notificationService );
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

    // Mock usuarios de test (comprador y vendedor)
    const usuariosTest = {
      1: { id: 1, nombre: "Comprador Test", tipo: "comprador" },
      2: { id: 2, nombre: "Vendedor Test", tipo: "vendedor" },
    };
    mockUsuarioRepository.buscarUsuario.mockImplementation((id) => Promise.resolve(usuariosTest[id]));

    // Mock producto válido (vendedor como id, no objeto)
    mockProductoRepository.buscarProducto.mockResolvedValue({
      id: 10,
      titulo: "Producto Test",
      descripcion: "desc",
      stock: 10,
      disponible: true,
      vendedor: 2, 
      precioUnitario: 100,
      categorias: ["cat"],
      moneda: "PESO_ARG",
      fotos: [],
      toJSON() { return { ...this, vendedor: 2 }; },
    });
    mockProductoRepository.getPrecioUnitario.mockResolvedValue(100);

    mockNotificacionRepository.crear.mockResolvedValue({ id: 1, usuarioDestino: 2, mensaje: 'notificacion', leida: false, fechaAlta: new Date() });
    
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
