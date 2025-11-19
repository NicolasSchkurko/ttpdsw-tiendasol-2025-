import express from "express";
import request from "supertest";
import notificacionRoutes from "../../routes/notificacionesRoutes.js";
import { NotificacionController } from "../../controllers/notificacionesController.js";

//Para no imprimir los console logs durante las pruebas
jest.spyOn(console, "error").mockImplementation(() => {});

describe("notificacionRoutes", () => {
  let app;
  let mockService;
  let controller;

  beforeEach(() => {
    mockService = {
      marcarComoLeida: jest.fn(),
    };

    controller = new NotificacionController(mockService);

    app = express();
    app.use(express.json());
    app.use(notificacionRoutes(controller));
  });

  test("PATCH /notificaciones/:id/leida → marca como leída y responde con 200", async () => {
    const notificacionMock = {
      id: "123",
      mensaje: "Tu pedido fue enviado",
      leida: true,
      fechaLeida: new Date().toISOString(),
    };

    mockService.marcarComoLeida.mockResolvedValue(notificacionMock);

    const res = await request(app).patch("/notificaciones/123/leida");

    expect(mockService.marcarComoLeida).toHaveBeenCalledWith("123");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      message: "Notificación marcada como leída.",
      notificacion: expect.objectContaining({ id: "123", leida: true }),
    });
  });

  test("PATCH /notificaciones/:id/leida → responde con 404 si el ID está vacío", async () => {
    const res = await request(app).patch("/notificaciones//leida");

    expect(res.status).toBe(404);
  });

  test("PATCH /notificaciones/:id/leida → responde con 500 si no se encuentra la notificación", async () => {
    mockService.marcarComoLeida.mockRejectedValue(
      new Error("Notificación con ID 999 no encontrada."),
    );

    const res = await request(app).patch("/notificaciones/999/leida");

    expect(res.status).toBe(500);
    expect(res.body.message).toBe("Ups. Algo sucedió en el servidor.");
  });
});
