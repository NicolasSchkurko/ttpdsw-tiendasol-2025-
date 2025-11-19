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
      actualizar: jest.fn(),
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

  test("crear: crea un pedido exitosamente (caso feliz)", async () => {
    const pedidoDto = {
      compradorId: "1",
      items: [{ productoId: "101", cantidad: 2 }],
      moneda: "ARS",
      direccionDeEntrega: { calle: "Av. Siempre Viva 742" },
    };

    const mockUsuario = { id: "1", tipo: "comprador" };
    const mockProducto = {
      id: "101",
      nombre: "Producto Test",
      vendedor: { id: "44" },
      tieneStock: jest.fn().mockReturnValue(true),
      reducirStock: jest.fn(),
      toJSON: jest.fn().mockReturnValue({ id: "101", stock: 8 }),
    };
    const mockPedidoCreado = { id: "p123", ...pedidoDto };

    usuarioService.buscarUsuarioPorId.mockResolvedValue(mockUsuario);
    productoService.buscarPorId.mockResolvedValue(mockProducto);
    productoService.actualizar.mockResolvedValue(undefined);
    pedidoRepository.crear.mockResolvedValue(mockPedidoCreado);
    notificacionService.notificarPedidoCreado.mockResolvedValue(undefined);

    const result = await pedidoService.crear(pedidoDto);

    expect(result).toEqual(mockPedidoCreado);
  });

  test("crear: lanza error si el comprador no existe", async () => {
    const pedidoDto = { compradorId: "999", items: [] };

    usuarioService.buscarUsuarioPorId.mockRejectedValue(
      new Error("El comprador no existe"),
    );

    await expect(pedidoService.crear(pedidoDto)).rejects.toThrow(
      "El comprador no existe",
    );
  });

  test("crear: lanza error si el producto no existe", async () => {
    const pedidoDto = {
      compradorId: "1",
      items: [{ productoId: "999", cantidad: 2 }],
    };

    usuarioService.buscarUsuarioPorId.mockResolvedValue({ id: "1" });
    productoService.buscarPorId.mockRejectedValue(
      new Error("El producto no existe"),
    );

    await expect(pedidoService.crear(pedidoDto)).rejects.toThrow(
      "El producto no existe",
    );
  });

  test("cancelar: cancela un pedido correctamente", async () => {
    const mockUsuario = { id: "1" };
    const mockPedido = { id: "123" };

    usuarioService.buscarUsuarioPorId.mockResolvedValue(mockUsuario);
    pedidoRepository.cancelarPedido.mockResolvedValue(mockPedido);

    const result = await pedidoService.cancelar("123", { usuarioId: "1" });
    expect(result).toEqual(mockPedido);
  });

  test("enviar: marca un pedido como enviado correctamente", async () => {
    const mockUsuario = { id: "1" };
    const mockPedido = { id: "123" };

    usuarioService.buscarUsuarioPorId.mockResolvedValue(mockUsuario);
    pedidoRepository.enviarPedido.mockResolvedValue(mockPedido);

    const result = await pedidoService.enviar("123", "1");
    expect(result).toEqual(mockPedido);
  });

  test("consultar: devuelve un pedido por su ID", async () => {
    const mockPedido = { id: "123" };

    pedidoRepository.buscarPedido.mockResolvedValue(mockPedido);

    const result = await pedidoService.consultar("123");
    expect(result).toEqual(mockPedido);
  });

  test("buscarTodos: devuelve una lista vacía si no hay pedidos", async () => {
    const filtros = { usuarioId: "1" };

    usuarioService.buscarUsuarioPorId.mockResolvedValue({ id: "1" });
    pedidoRepository.buscarTodos.mockResolvedValue([]);

    const result = await pedidoService.buscarTodos(filtros);
    expect(result).toHaveLength(0);
  });
});
