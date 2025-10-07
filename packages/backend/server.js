import express from "express";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import { swaggerSpecs } from "./swaggerConfig.js"; // Importa la configuración

export class Server {
  routes = [];

  constructor(app, port) {
    this.app = app;
    this.port = port;
    this.app.use(express.json());

    this.app.use(morgan(":method :url :status - :response-time ms"));

    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
  }

  addRoute(route) {
    this.routes.push(route);
  }

  configureRoutes() {
    this.routes.forEach((route) => this.app.use(route));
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
