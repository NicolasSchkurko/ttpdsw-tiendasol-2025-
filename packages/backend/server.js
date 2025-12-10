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

    const envOrigins = process.env.FRONTEND_URL || "";

    const allowedOrigins = envOrigins.split(",").map((url) => url.trim());

    this.app.use(
      cors({
        origin: allowedOrigins,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true,
      }),
    );

    this.app.use(express.static("public"));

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
      console.log(`🔒 CORS habilitado para: ${process.env.FRONTEND_URL}`);
      console.log(
        `📄 Documentación disponible en http://localhost:${this.port}/api-docs`,
      );
    });
  }
}