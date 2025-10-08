import { PedidoService } from "../../services/PedidoService.js";

describe("PedidoService", () => {
  let pedidoService;
  let pedidoRepository;
  let usuarioService;
  let productoService;
  let notificacionService;

  beforeEach(() => {
    pedidoRepository = {
      crear: jest.fn(),
      cancelarPedido: jest.fn(),
      enviarPedido: jest.fn(),
      buscarPedido: jest.fn(),
      buscarTodos: jest.fn(),
    };

    usuarioService = {
      buscarUsuarioPorId: jest.fn(),
    };

    productoService = {
      buscarPorId: jest.fn(),
    };

    notificacionService = {
      notificarPedidoCreado: jest.fn(),
    };

    pedidoService = new PedidoService(
      pedidoRepository,
      usuarioService,
      productoService,
      notificacionService,
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("crear: debería crear un pedido correctamente", async () => {
    const mockVendedor = {
      id: "1",
      tipo: "vendedor",
      nombre: "Tigre Unicornio",
      email: "alguien@gmail.com",
      telefono: "123",
      fechaAlta: new Date(),
    };

    const mockProducto = {
      id: "101",
      precioUnitario: 100,
      tieneStock: jest.fn().mockReturnValue(true),
      vendedor: mockVendedor,
    };

    const mockUsuario = { id: "1", tipo: "comprador" };

    const pedidoDto = {
      compradorId: "1",
      items: [{ productoId: "101", cantidad: 2 }],
      moneda: "ARS",
      direccionDeEntrega: {
        calle: "Falsa",
        altura: "123",
        ciudad: "Springfield",
        provincia: "Buenos Aires",
        pais: "Argentina",
        codigoPostal: "1234",
      },
    };

    usuarioService.buscarUsuarioPorId.mockResolvedValue(mockUsuario);
    productoService.buscarPorId.mockResolvedValue(mockProducto);
    pedidoRepository.crear.mockResolvedValue({
      id: "999",
      vendedor: mockVendedor,
      comprador: mockUsuario,
      itemsPedidos: [],
      total: 200,
      direccionDeEntrega: pedidoDto.direccionDeEntrega,
    });
    notificacionService.notificarPedidoCreado.mockResolvedValue();

    const result = await pedidoService.crear(pedidoDto);

    expect(result.id).toBe("999");
    expect(pedidoRepository.crear).toHaveBeenCalled();
    expect(notificacionService.notificarPedidoCreado).toHaveBeenCalled();
  });

  test("crear: lanza error si no hay stock suficiente", async () => {
    const mockVendedor = {
      id: "1",
      tipo: "vendedor",
      nombre: "Tigre Unicornio",
      email: "alguien@gmail.com",
      telefono: "123",
      fechaAlta: new Date(),
    };

    const mockProducto = {
      id: "101",
      precioUnitario: 100,
      tieneStock: jest.fn().mockReturnValue(false),
      vendedor: mockVendedor,
    };

    const pedidoDto = {
      compradorId: "1",
      items: [{ productoId: "101", cantidad: 2 }],
      moneda: "ARS",
      direccionDeEntrega: {},
    };

    usuarioService.buscarUsuarioPorId.mockResolvedValue({ id: "1", tipo: "comprador" });
    productoService.buscarPorId.mockResolvedValue(mockProducto);

    await expect(pedidoService.crear(pedidoDto)).rejects.toThrow("No hay suficiente stock del producto");
  });

  test("buscarTodos: debería aplicar filtros correctamente", async () => {
    usuarioService.buscarUsuarioPorId.mockResolvedValue({ id: "1" });
    pedidoRepository.buscarTodos.mockResolvedValue([{ id: "123" }]);

    const filtros = {
      usuarioId: "1",
      estado: "PENDIENTE",
      pagina: "1",
      limite: "10",
    };

    const result = await pedidoService.buscarTodos(filtros);

    expect(result).toHaveLength(1);
    expect(pedidoRepository.buscarTodos).toHaveBeenCalledWith(
    expect.objectContaining({
      "comprador.id": "1",
      estadoPedido: "PENDIENTE",
    }),
    expect.objectContaining({
      pagina: 1,
      limite: 10,
    })
    );
  });
});