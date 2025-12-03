import { ProductoService } from "../../services/productoService.js";

describe("ProductoService", () => {
  let service;
  let mockRepository;
  let mockUsuarioService;

  beforeEach(() => {
    mockRepository = {
      crear: jest.fn(),
      buscarProducto: jest.fn(),
      buscarTodos: jest.fn(),
    };

    mockUsuarioService = {
      buscarUsuarioPorId: jest.fn(),
    };

    service = new ProductoService(mockRepository, mockUsuarioService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("crear: crea un producto y devuelve el producto creado", async () => {
    const productoDto = {
      vendedorId: "1",
      titulo: "Laptop Gamer",
      descripcion: "Laptop con procesador i7",
      precioUnitario: 1200,
      moneda: "ARS",
      categorias: ["electronica"],
      stock: 5,
      fotos: ["https://example.com/foto.jpg"],
      disponible: true,
    };

    const vendedorMock = {
      id: "1",
      nombre: "Aiuowki",
      email: "jiji@gmail.com",
      telefono: "123456789",
      tipo: "vendedor",
      fechaAlta: new Date(),
      toJSON: () => ({
        id: "1",
        nombre: "Aiuowki",
        email: "jiji@gmail.com",
        telefono: "123456789",
        tipo: "vendedor",
        fechaAlta: new Date(),
      }),
    };

    mockUsuarioService.buscarUsuarioPorId.mockResolvedValue(vendedorMock);

    const productoCreadoMock = {
      id: "99",
      titulo: "Laptop Gamer",
      descripcion: "Laptop con procesador i7",
      precioUnitario: 1200,
      moneda: "ARS",
      categorias: ["electronica"],
      stock: 5,
      fotos: ["https://example.com/foto.jpg"],
      disponible: true,
      vendedor: vendedorMock,
    };

    mockRepository.crear.mockResolvedValue(productoCreadoMock);

    const result = await service.crear(productoDto);

    expect(mockUsuarioService.buscarUsuarioPorId).toHaveBeenCalledWith("1");
    expect(mockRepository.crear).toHaveBeenCalled();
    expect(result).toEqual(productoCreadoMock);
  });
});
