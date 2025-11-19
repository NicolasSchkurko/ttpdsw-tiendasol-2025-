import { Pedido } from "../../models/entities/Pedido.js";
import { ItemPedido } from "../../models/entities/ItemPedido.js";
import { PedidoCancelado } from "../../errors/PedidoCancelado.js";
import { ErrorDeValidacionUser } from "../../errors/ErrorValidacionUser.js";
import { ErrorItems } from "../../errors/ErrorItems.js";
import { Usuario } from "../../models/entities/Usuario.js";

describe("Pedido", () => {
  const mockVendedor = {
    id: "1",
    nombre: "Hola Sr. Thompson",
    email: "sr.thmpson@gmail.com",
    telefono: "123",
    tipo: "vendedor",
    fechaAlta: new Date(),
  };

  const mockComprador = new Usuario(
    "1",
    "Muerte a Mundo Gaturro",
    "clubpenguincomeback@gmail.com",
    "456",
    "comprador",
    new Date(),
  );

  const mockProducto = {
    id: "1",
    titulo: "Producto",
    precioUnitario: 100,
    vendedor: mockVendedor,
    tieneStock: jest.fn().mockReturnValue(true),
  };

  const direccion = {
    calle: "Falsa",
    altura: "123",
    ciudad: "Springfield",
    provincia: "Buenos Aires",
    pais: "Argentina",
    codigoPostal: "1234",
  };

  test("calcula el total correctamente", () => {
    const item1 = new ItemPedido(mockProducto, 2);
    const item2 = new ItemPedido(mockProducto, 1);

    const pedido = new Pedido(
      "1",
      mockComprador,
      [item1, item2],
      "ARS",
      direccion,
    );
    expect(pedido.total).toBe(300);
  });

  test("valida que todos los productos sean del mismo vendedor", () => {
    const item1 = new ItemPedido(mockProducto, 1);
    const pedido = new Pedido("1", mockComprador, [item1], "ARS", direccion);
    expect(pedido.vendedor.id).toBe("1");
  });

  test("lanza ErrorItems si los productos son de distintos vendedores", () => {
    const otroVendedor = { ...mockVendedor, id: "2" };
    const producto2 = { ...mockProducto, vendedor: otroVendedor };

    const item1 = new ItemPedido(mockProducto, 1);
    const item2 = new ItemPedido(producto2, 1);

    expect(() => {
      new Pedido("1", mockComprador, [item1, item2], "ARS", direccion);
    }).toThrow(ErrorItems);
  });

  test("marcarComoCancelado cambia el estado y genera notificación", () => {
    const item = new ItemPedido(mockProducto, 1);
    const pedido = new Pedido("1", mockComprador, [item], "ARS", direccion);

    pedido.marcarComoCancelado(mockComprador, "Cliente se arrepintió");

    expect(pedido.estadoPedido).toBe("CANCELADO");
    expect(pedido.notificaciones).toHaveLength(1);
  });

  test("marcarComoCancelado lanza ErrorDeValidacionUser si el usuario no es el comprador", () => {
    const item = new ItemPedido(mockProducto, 1);
    const pedido = new Pedido("1", mockComprador, [item], "ARS", direccion);

    const otroUsuario = { ...mockComprador, id: "otro" };

    expect(() => {
      pedido.marcarComoCancelado(otroUsuario, "Motivo");
    }).toThrow(ErrorDeValidacionUser);
  });

  test("marcarComoEnviado cambia el estado si el vendedor es correcto", () => {
    const item = new ItemPedido(mockProducto, 1);
    const pedido = new Pedido("1", mockComprador, [item], "ARS", direccion);

    pedido.marcarComoEnviado(mockVendedor);

    expect(pedido.estadoPedido).toBe("ENVIADO");
  });

  test("marcarComoEnviado lanza ErrorDeValidacionUser si el vendedor no coincide", () => {
    const item = new ItemPedido(mockProducto, 1);
    const pedido = new Pedido("1", mockComprador, [item], "ARS", direccion);

    const otroVendedor = { ...mockVendedor, id: "otro" };

    expect(() => {
      pedido.marcarComoEnviado(otroVendedor);
    }).toThrow(ErrorDeValidacionUser);
  });

  test("verificarEstado lanza PedidoCancelado si el estado ya es CANCELADO", () => {
    const item = new ItemPedido(mockProducto, 1);
    const pedido = new Pedido("1", mockComprador, [item], "ARS", direccion);
    pedido.estadoPedido = "CANCELADO";

    expect(() => {
      pedido.verificarEstado("1", "1", "msg");
    }).toThrow(PedidoCancelado);
  });

  test("toJSON devuelve estructura esperada", () => {
    const item = new ItemPedido(mockProducto, 1);
    const pedido = new Pedido("1", mockComprador, [item], "ARS", direccion);

    const json = pedido.toJSON();
    expect(json).toHaveProperty("id", "1");
    expect(json).toHaveProperty("estadoPedido", "PENDIENTE");
    expect(json.itemsPedidos[0]).toHaveProperty("precioTotal", 100);
  });
});
