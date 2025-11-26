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

    // --- CORRECCIÓN CORS ---
    // Usamos la variable de entorno de Railway. Si no existe, usamos "*" (permitir todo)
    // para que no te bloquee mientras configuras.
    this.app.use(
      cors({
        origin: process.env.FRONTEND_URL || "*", 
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
    // --- CORRECCIÓN ERROR 502 (CRUCIAL) ---
    // Agregamos "0.0.0.0" para abrir el servidor a internet.
    // Sin esto, Railway rechaza la conexión.
    this.app.listen(this.port, "0.0.0.0", () => {
      console.log(`🚀 Servidor corriendo en puerto ${this.port}`);
      console.log(
        `📄 Documentación disponible en http://localhost:${this.port}/api-docs`,
      );
    });
  }
}