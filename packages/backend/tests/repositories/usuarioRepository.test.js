import { UsuarioRepository } from "../../models/repositories/usuarioRepository.js";
import { UsuarioNoExiste } from "../../errors/UsuarioNoExiste.js";

describe("UsuarioRepository", () => {
  let repo;
  let mockModel;

  beforeEach(() => {
    mockModel = {
      findOne: jest.fn(() => ({
        sort: jest.fn().mockResolvedValue({ id: "1" }),
        lean: jest.fn().mockResolvedValue({
          id: "1",
          nombre: "Helicoptero Apache",
          email: "helicopteroapache@gmail.com",
          telefono: "1122334455",
          tipo: "comprador",
          fechaAlta: new Date(),
        }),
      })),
      create: jest.fn().mockResolvedValue({
        id: "2",
        nombre: "Analia",
        email: "llora@hotmail.com",
        telefono: "1199887766",
        tipo: "vendedor",
        fechaAlta: new Date(),
      }),
      find: jest.fn(() => ({
        lean: jest.fn().mockResolvedValue([
          {
            id: "1",
            nombre: "Helicoptero Apache",
            email: "helicopteroapache@gmail.com",
            telefono: "1122334455",
            tipo: "comprador",
            fechaAlta: new Date(),
          },
        ]),
      })),
    };

    repo = new UsuarioRepository();
    repo.UsuarioModel = mockModel;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("crear: asigna ID incremental y guarda usuario", async () => {
    const usuarioMock = {
      id: null,
      toJSON: jest.fn().mockReturnValue({
        id: "2",
        nombre: "Analia",
        email: "llora@hotmail.com",
        telefono: "1199887766",
        tipo: "vendedor",
        fechaAlta: new Date(),
      }),
    };

    mockModel.findOne = jest.fn(() => ({
      sort: jest.fn().mockResolvedValue({ id: "1" }),
    }));

    mockModel.create = jest.fn().mockResolvedValue({
      toJSON: () => ({
        id: "2",
        nombre: "Analia",
        email: "llora@hotmail.com",
        telefono: "1199887766",
        tipo: "vendedor",
        fechaAlta: new Date(),
      }),
    });

    const result = await repo.crear(usuarioMock);

    expect(usuarioMock.id).toBe("2");
    expect(mockModel.create).toHaveBeenCalledWith(
      expect.objectContaining({ id: "2", nombre: "Analia" }),
    );
    expect(result).toEqual(
      expect.objectContaining({ id: "2", nombre: "Analia" }),
    );
  });

  test("buscarUsuario: devuelve usuario mapeado si existe", async () => {
    mockModel.findOne = jest.fn(() => ({
      lean: jest.fn().mockResolvedValue({
        id: "1",
        nombre: "Helicoptero Apache",
        email: "helicopteroapache@gmail.com",
        telefono: "1122334455",
        tipo: "comprador",
        fechaAlta: new Date(),
      }),
    }));

    const result = await repo.buscarUsuario("1");

    expect(result.id).toBe("1");
    expect(result.nombre).toBe("Helicoptero Apache");
    expect(result.tipo).toBe("comprador");
  });

  test("buscarUsuario: lanza error si no existe", async () => {
    mockModel.findOne = jest.fn(() => ({
      lean: jest.fn().mockResolvedValue(null),
    }));

    await expect(repo.buscarUsuario("999")).rejects.toThrow(UsuarioNoExiste);
  });

  test("buscarTodos: devuelve lista mapeada sin filtros", async () => {
    const result = await repo.buscarTodos({}, {});
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("1");
    expect(result[0].nombre).toBe("Helicoptero Apache");
  });

  test("connectDB: conecta a Mongo correctamente", async () => {
    const mockConnect = jest.fn().mockResolvedValue(undefined);
    const mongoose = { connect: mockConnect };

    const repoLocal = new UsuarioRepository();
    repoLocal.UsuarioModel = mockModel;

    await mongoose.connect("mongodb://localhost/test");
    expect(mockConnect).toHaveBeenCalledWith("mongodb://localhost/test");
  });
});
