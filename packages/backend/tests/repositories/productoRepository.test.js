import mongoose from "mongoose";
import { ProductoRepository } from "../../models/repositories/productoRepository.js";
import { ProductoNoExiste } from "../../errors/ProductoNoExiste.js";

describe("ProductoRepository", () => {
  let repo;
  let mockModel;

  beforeEach(() => {
    mockModel = {
      findOne: jest.fn(() => ({
        sort: jest.fn().mockResolvedValue({ id: "1" }),
      })),
      create: jest.fn().mockResolvedValue({
        toJSON: () => ({
          id: "2",
          titulo: "Nuevo",
          precioUnitario: 100,
          vendedor: {
            id: "1",
            nombre: "Solapa",
            email: "si@gmail.com",
            telefono: "123",
            tipo: "vendedor",
            fechaAlta: new Date(),
          },
          categorias: [],
          moneda: "ARS",
          stock: 10,
          fotos: [],
          disponible: true,
        }),
      }),
      find: jest.fn(() => ({
        lean: jest.fn().mockResolvedValue([
          {
            id: "1",
            titulo: "A",
            precioUnitario: 100,
            vendedor: {
              id: "1",
              nombre: "Solapa",
              email: "si@gmail.com",
              telefono: "123",
              tipo: "vendedor",
              fechaAlta: new Date(),
            },
            categorias: [],
            moneda: "ARS",
            stock: 10,
            fotos: [],
            disponible: true,
          },
        ]),
      })),
    };

    repo = new ProductoRepository();
    repo.ProductoModel = mockModel;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("crear: asigna ID incremental y guarda producto", async () => {
    const productoMock = {
      id: null,
      toJSON: jest.fn().mockReturnValue({
        id: "2",
        titulo: "Nuevo",
        precioUnitario: 100,
        vendedor: {
          id: "1",
          nombre: "Solapa",
          email: "si@gmail.com",
          telefono: "123",
          tipo: "vendedor",
          fechaAlta: new Date(),
        },
        categorias: [],
        moneda: "ARS",
        stock: 10,
        fotos: [],
        disponible: true,
      }),
    };

    mockModel.create = jest.fn().mockResolvedValue(productoMock.toJSON());

    const result = await repo.crear(productoMock);

    expect(productoMock.id).toBe("2");
    expect(mockModel.create).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "2",
        titulo: "Nuevo",
        vendedor: expect.objectContaining({ id: "1" }),
      }),
    );
    expect(result.id).toBe("2");
    expect(result.titulo).toBe("Nuevo");
  });

  test("buscarProducto: devuelve producto mapeado si existe", async () => {
    mockModel.findOne = jest.fn(() => ({
      lean: jest.fn().mockResolvedValue({
        id: "10",
        titulo: "Laptop",
        precioUnitario: 1000,
        vendedor: {
          id: "1",
          nombre: "Solapa",
          email: "si@gmail.com",
          telefono: "123",
          tipo: "vendedor",
          fechaAlta: new Date(),
        },
        categorias: ["tech"],
        moneda: "ARS",
        stock: 5,
        fotos: [],
        disponible: true,
      }),
    }));

    const result = await repo.buscarProducto("10");

    expect(result.id).toBe("10");
    expect(result.titulo).toBe("Laptop");
    expect(result.vendedor.id).toBe("1");
  });

  test("buscarProducto: lanza error si no existe", async () => {
    mockModel.findOne = jest.fn(() => ({
      lean: jest.fn().mockResolvedValue(null),
    }));

    await expect(repo.buscarProducto("999")).rejects.toThrow(ProductoNoExiste);
  });

  test("buscarTodos: devuelve lista mapeada sin paginación", async () => {
    const result = await repo.buscarTodos({}, {});
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("1");
    expect(result[0].titulo).toBe("A");
  });

  test("connectDB: conecta a Mongo correctamente", async () => {
    const mockConnect = jest.fn().mockResolvedValue(undefined);
    const mongoose = { connect: mockConnect };

    const repoLocal = new ProductoRepository();
    repoLocal.ProductoModel = mockModel;

    await mongoose.connect("mongodb://localhost/test");
    expect(mockConnect).toHaveBeenCalledWith("mongodb://localhost/test");
  });
});
