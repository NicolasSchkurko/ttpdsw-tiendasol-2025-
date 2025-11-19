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
    this.app.use(
      cors({
        origin: "http://localhost:4000",
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true,
      }),
    );

    app.use(express.static("public"));

    // 2. Llamamos a las funciones para que configuren la app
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
    this.app.listen(this.port, () => {
      console.log(`Servidor corriendo en http://localhost:${this.port}`);
      console.log(
        `Documentación de API disponible en http://localhost:${this.port}/api-docs`,
      );
    });
  }
}
