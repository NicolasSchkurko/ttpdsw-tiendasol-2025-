import { PedidoRepository } from "../../models/repositories/pedidoRepository.js";
import { PedidoNoExiste } from "../../errors/PedidoNoExiste.js";

jest.mock("mongoose", () => {
  const actual = jest.requireActual("mongoose");
  return {
    ...actual,
    model: jest.fn(() => ({
      findOne: jest.fn(),
      find: jest.fn(),
      create: jest.fn(),
      updateOne: jest.fn(),
    })),
  };
});

describe("PedidoRepository", () => {
  let repo;
  let PedidoModelMock;
  let NotificacionModelMock;

  beforeEach(() => {
    repo = new PedidoRepository();
    PedidoModelMock = repo.PedidoModel;
    NotificacionModelMock = repo.NotificacionModel;
  });

  test("crear asigna ID incremental y guarda el pedido", async () => {
    const pedidoMock = {
      esDelMismoVendedor: jest.fn(() => true),
      toJSON: jest.fn(() => ({ id: "101", total: 100 })),
    };

    PedidoModelMock.findOne.mockReturnValue({
      sort: jest.fn().mockResolvedValue({ id: "100" }),
    });

    PedidoModelMock.create.mockResolvedValue({
      id: "101",
      total: 100,
      comprador: {
        id: "1",
        nombre: "Toallin",
        email: "toallin@example.com",
        telefono: "123456",
        tipo: "comprador",
        fechaAlta: new Date().toISOString(),
      },
      itemsPedidos: [],
      moneda: "ARG",
      direccionDeEntrega: {},
      estadoPedido: "PENDIENTE",
      fechaCreacion: new Date().toISOString(),
    });

    const result = await repo.crear(pedidoMock);

    expect(pedidoMock.esDelMismoVendedor).toHaveBeenCalled();
    expect(pedidoMock.id).toBe("101");
    expect(PedidoModelMock.create).toHaveBeenCalledWith({
      id: "101",
      total: 100,
    });
    expect(result).toBeDefined();
  });

  test("buscarPedido devuelve el pedido si existe", async () => {
    const pedidoPlano = {
      id: "1",
      comprador: {
        id: "1",
        nombre: "Toallin",
        email: "toallin@example.com",
        telefono: "123456",
        tipo: "comprador",
        fechaAlta: new Date().toISOString(),
      },
      itemsPedidos: [],
      moneda: "ARG",
      direccionDeEntrega: {},
      estadoPedido: "PENDIENTE",
      fechaCreacion: new Date().toISOString(),
    };

    PedidoModelMock.findOne.mockReturnValue({
      lean: () => Promise.resolve(pedidoPlano),
    });

    const result = await repo.buscarPedido("1");

    expect(PedidoModelMock.findOne).toHaveBeenCalledWith(
      { id: "1" },
      { _id: 0 },
    );
    expect(result.id).toBe("1");
  });

  test("buscarPedido lanza PedidoNoExiste si no está", async () => {
    PedidoModelMock.findOne.mockReturnValue({
      lean: () => Promise.resolve(null),
    });

    await expect(repo.buscarPedido("999")).rejects.toThrow(PedidoNoExiste);
  });

  test("buscarTodos devuelve lista de pedidos", async () => {
    PedidoModelMock.find.mockReturnValue({
      lean: () =>
        Promise.resolve([
          {
            id: "1",
            comprador: {
              id: "1",
              nombre: "Toallin",
              email: "toallin@example.com",
              telefono: "123456",
              tipo: "comprador",
              fechaAlta: new Date().toISOString(),
            },
            itemsPedidos: [],
            moneda: "ARG",
            direccionDeEntrega: {},
            estadoPedido: "PENDIENTE",
            fechaCreacion: new Date().toISOString(),
          },
        ]),
    });

    const result = await repo.buscarTodos({ estadoPedido: "PENDIENTE" });

    expect(PedidoModelMock.find).toHaveBeenCalledWith({
      estadoPedido: "PENDIENTE",
    });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("1");
  });

  test("crearID devuelve el siguiente ID incremental", async () => {
    PedidoModelMock.findOne.mockReturnValue({
      sort: jest.fn().mockResolvedValue({ id: "5" }),
    });

    const result = await repo.crearID();

    expect(result).toBe("6");
  });

  test("cancelarPedido actualiza estado y guarda notificación", async () => {
    const pedidoEntityMock = {
      id: "123",
      marcarComoCancelado: jest.fn(() => {}),
      notificaciones: [{ toJSON: jest.fn(() => ({ id: "1" })) }],
      toJSON: jest.fn(() => ({ id: "123", estadoPedido: "CANCELADO" })),
    };

    repo.buscarPedido = jest.fn(() => Promise.resolve(pedidoEntityMock));
    NotificacionModelMock.create.mockResolvedValue({});
    PedidoModelMock.updateOne.mockResolvedValue({});

    const result = await repo.cancelarPedido("123", { id: "1" }, "motivo");

    expect(pedidoEntityMock.marcarComoCancelado).toHaveBeenCalled();
    expect(NotificacionModelMock.create).toHaveBeenCalled();
    expect(PedidoModelMock.updateOne).toHaveBeenCalled();
    expect(result.id).toBe("123");
  });

  test("enviarPedido actualiza estado y guarda", async () => {
    const pedidoEntityMock = {
      estadoPedido: "ENVIADO",
      marcarComoEnviado: jest.fn(() => {}),
      toJSON: jest.fn(() => ({ id: "123", estadoPedido: "ENVIADO" })),
    };

    repo.buscarPedido = jest.fn(() => Promise.resolve(pedidoEntityMock));
    PedidoModelMock.updateOne.mockResolvedValue({});

    const result = await repo.enviarPedido("123", { id: "1" });

    expect(pedidoEntityMock.marcarComoEnviado).toHaveBeenCalled();
    expect(PedidoModelMock.updateOne).toHaveBeenCalled();
    expect(result.estadoPedido).toBe("ENVIADO");
  });
});
