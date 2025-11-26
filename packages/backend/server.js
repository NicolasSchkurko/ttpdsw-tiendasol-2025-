import express from "express";
import morgan from "morgan";
import { setupHealthCheck } from "./setup/healthCheckSetup.js";
import { setupSwagger } from "./setup/swaggerSetup.js";
import cors from "cors";

export class Server {
  routes = [];

  constructor(app, port) {
    this.app = app;
    this.port = port;
    this.app.use(express.json());

    this.app.use(morgan(":method :url :status - :response-time ms"));

    // --- CORRECCIÓN CORS: ACEPTAR CUALQUIER IP ---
    this.app.use(
      cors({
        // Al poner 'origin: true', le decimos a Express que acepte automáticamente
        // cualquier origen que le haga una petición. Es ideal para evitar bloqueos.
        origin: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true,
      }),
    );

    this.app.use(express.static("public"));

    // Configuración de HealthCheck y Swagger
    setupHealthCheck(this.app);
    setupSwagger(this.app);
  }

  addRoute(route) {
    this.routes.push(route);
  }

  configureRoutes(basePath) {
    this.routes.forEach((route) => this.app.use(basePath, route));
  }

  launch() {
    this.app.listen(this.port, "0.0.0.0", () => {
      console.log(`🚀 Servidor corriendo en puerto ${this.port}`);
      console.log(
        `📄 Documentación disponible en http://localhost:${this.port}/api-docs`,
      );
    });
  }
}