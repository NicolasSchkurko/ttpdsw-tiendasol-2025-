import { PedidoRepository } from "../models/repositories/pedidoRepository.js";
import { PedidoNoExiste } from "../errors/PedidoNoExiste.js";
import fs from "node:fs/promises";

//intercepta las llamadas de lectura/escritura para simular la escritura
jest.mock("node:fs/promises");

describe("PedidoRepository", () => {
  let repo;

  const pedidoMock = {
    id: "1",
    comprador: {
      id: "u1",
      nombre: "Brisa",
      email: "brisa@example.com",
      telefono: "123456",
      tipo: "CLIENTE",
      fechaAlta: new Date().toISOString(),
    },
    itemsPedidos: [
      {
        producto: {
          id: "p1",
          titulo: "Producto A",
          descripcion: "Desc",
          precioUnitario: 100,
          categorias: ["cat1"],
          moneda: "ARS",
          stock: 10,
          fotos: [],
          disponible: true,
          vendedor: {
            id: "v1",
            nombre: "Vendedor",
            email: "vendedor@example.com",
            telefono: "789456",
            tipo: "VENDEDOR",
            fechaAlta: new Date().toISOString(),
          },
        },
        cantidad: 2,
      },
    ],
    moneda: "ARS",
    direccionDeEntrega: "Calle Falsa 123",
    estadoPedido: "CREADO",
    fechaCreacion: new Date().toISOString(),
  };

  beforeEach(() => {
    repo = new PedidoRepository();
    jest.clearAllMocks();
  });

  test("buscarTodos devuelve lista vacía si archivo no existe", async () => {
    fs.readFile.mockRejectedValue({ code: "ENOENT" });
    const result = await repo.buscarTodos();
    expect(result).toEqual([]);
  });

  //simula un archivo con un pedido y verifica que se parsea correctamente y se recontruye como instancia
  test("buscarTodos parsea y devuelve pedidos", async () => {
    fs.readFile.mockResolvedValue(JSON.stringify([pedidoMock]));
    const result = await repo.buscarTodos();
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("1");
  });

  //valida que se encuentre el pedido correspondiente
  test("buscarPedido devuelve el pedido si existe", async () => {
    fs.readFile.mockResolvedValue(JSON.stringify([pedidoMock]));
    const result = await repo.buscarPedido("1");
    expect(result.id).toBe("1");
  });

  //verifica que se lance la excepcion
  test("buscarPedido lanza PedidoNoExiste si no está", async () => {
    fs.readFile.mockResolvedValue(JSON.stringify([]));
    await expect(repo.buscarPedido("999")).rejects.toThrow(PedidoNoExiste);
  });

  //verifica que se filtre correctamente por comprador
  test("historialUser filtra pedidos por comprador.id", async () => {
    const otroPedido = {
      ...pedidoMock,
      id: "2",
      comprador: { ...pedidoMock.comprador, id: "u2" },
    };
    fs.readFile.mockResolvedValue(JSON.stringify([pedidoMock, otroPedido]));
    const result = await repo.historialUser("u1");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("1");
  });

  //simula un archivo con un pedido, que el nuevo pedido reciba id=2 y confirma que se llamó a escritura
  test("crear asigna ID incremental y guarda el pedido", async () => {
    fs.readFile.mockResolvedValue(JSON.stringify([pedidoMock]));
    fs.writeFile.mockResolvedValue();

    const nuevoPedido = {
      comprador: pedidoMock.comprador,
      itemsPedidos: pedidoMock.itemsPedidos,
      moneda: "ARS",
      direccionDeEntrega: "Calle Nueva 456",
    };

    const creado = await repo.crear(nuevoPedido);
    expect(creado.id).toBe("2");
    expect(fs.writeFile).toHaveBeenCalled();
  });
});
