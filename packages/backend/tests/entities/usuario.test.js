import { Usuario } from "../../models/entities/Usuario.js";

describe("Usuario", () => {
  test("constructor asigna correctamente los valores", () => {
    const fechaAlta = new Date("2025-10-08T00:00:00Z");

    const usuario = new Usuario(
      "1",
      "garrison",
      "profesorgarrison@hot.mail.com",
      "1122334455",
      "vendedor",
      fechaAlta,
    );

    expect(usuario.id).toBe("1");
    expect(usuario.nombre).toBe("garrison");
    expect(usuario.email).toBe("profesorgarrison@hot.mail.com");
    expect(usuario.telefono).toBe("1122334455");
    expect(usuario.tipo).toBe("vendedor");
    expect(usuario.fechaAlta).toBe(fechaAlta);
  });

  test("toJSON devuelve estructura esperada", () => {
    const fechaAlta = new Date("2025-10-08T00:00:00Z");

    const usuario = new Usuario(
      "2",
      "Banana",
      "lol@minecraft.com",
      "1199887766",
      "comprador",
      fechaAlta,
    );

    const json = usuario.toJSON();

    expect(json).toEqual({
      id: "2",
      nombre: "Banana",
      email: "lol@minecraft.com",
      telefono: "1199887766",
      tipo: "comprador",
      fechaAlta: fechaAlta,
    });
  });

  test("toJSON conserva el tipo Date en fechaAlta", () => {
    const fechaAlta = new Date();
    const usuario = new Usuario(
      "3",
      "Carlos",
      "c@yahoo.com",
      "111",
      "comprador",
      fechaAlta,
    );

    const json = usuario.toJSON();
    expect(json.fechaAlta instanceof Date).toBe(true);
  });
});
