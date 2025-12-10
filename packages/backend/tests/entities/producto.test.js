import { Producto } from "../../models/entities/Producto.js";

describe("Producto", () => {
  const vendedor = {
    id: "1",
    nombre: "Mafalda",
    email: "mafalda@gmail.com",
    telefono: "123",
    tipo: "vendedor",
    fechaAlta: new Date(),
    toJSON: function () {
      return { ...this };
    },
  };

  const baseProducto = () =>
    new Producto(
      "1",
      vendedor,
      "Laptop Gamer",
      "16GB RAM, i7",
      1200,
      ["tecnología"],
      "ARS",
      5,
      ["https://example.com/foto.jpg"],
      true,
    );

  test("estaDisponible devuelve true si hay stock suficiente", () => {
    const producto = baseProducto();
    expect(producto.estaDisponible(3)).toBe(true);
  });

  test("estaDisponible devuelve false si no hay stock suficiente", () => {
    const producto = baseProducto();
    expect(producto.estaDisponible(10)).toBe(false);
  });

  test("tieneStock devuelve true si hay stock suficiente", () => {
    const producto = baseProducto();
    expect(producto.tieneStock(5)).toBe(true);
  });

  test("tieneStock devuelve false si no hay stock suficiente", () => {
    const producto = baseProducto();
    expect(producto.tieneStock(6)).toBe(false);
  });

  test("reducirStock actualiza el stock y disponibilidad", () => {
    const producto = baseProducto();
    producto.reducirStock(3);
    expect(producto.stock).toBe(2);
    expect(producto.disponible).toBe(true);
  });

  test("reducirStock a cero marca como no disponible", () => {
    const producto = baseProducto();
    producto.reducirStock(5);
    expect(producto.stock).toBe(0);
    expect(producto.disponible).toBe(false);
  });

  test("reducirStock lanza error si la cantidad es mayor al stock", () => {
    const producto = baseProducto();
    expect(() => producto.reducirStock(6)).toThrow(
      "No hay suficiente stock para el producto Laptop Gamer",
    );
  });

  test("reducirStock lanza error si la cantidad es negativa o cero", () => {
    const producto = baseProducto();
    expect(() => producto.reducirStock(0)).toThrow(
      "La cantidad debe ser mayor a 0",
    );
  });

  test("aumentarStock incrementa el stock y marca como disponible", () => {
    const producto = baseProducto();
    producto.disponible = false;
    producto.stock = 0;
    producto.aumentarStock(3);
    expect(producto.stock).toBe(3);
    expect(producto.disponible).toBe(true);
  });

  test("toJSON devuelve estructura esperada", () => {
    const producto = baseProducto();
    const json = producto.toJSON();

    expect(json).toHaveProperty("id", "1");
    expect(json).toHaveProperty("titulo", "Laptop Gamer");
    expect(json).toHaveProperty("stock", 5);
    expect(json.vendedor).toHaveProperty("id", "1");
  });
});
