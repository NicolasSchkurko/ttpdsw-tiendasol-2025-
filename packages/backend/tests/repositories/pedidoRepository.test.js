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

  test("buscarPedido lanza PedidoNoExiste si no está", async () => {
    PedidoModelMock.findOne.mockReturnValue({
      lean: () => Promise.resolve(null),
    });

    await expect(repo.buscarPedido("999")).rejects.toThrow(PedidoNoExiste);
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
