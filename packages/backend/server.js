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

    app.use(express.static("public"));

    const swaggerOptions = {
      customSiteTitle: "API de Mi Tienda",
      customfavIcon: "https://i.ibb.co/HWQKjNd/Logo1.jpg",
      customCss: `
        .swagger-ui .topbar { display: none; }
        .swagger-ui .info .title { 
          display: flex;
          align-items: center;
        }
        .swagger-ui .info .title::before {
          content: '';
          display: inline-block;
          width: 50px;
          height: 50px;
          background-image: url('https://i.ibb.co/HWQKjNd/Logo1.jpg');
          background-size: contain;
          background-repeat: no-repeat;
          margin-right: 10px;
        }
      `,
    };

    app.use(
      "/api-docs",
      swaggerUi.serve,
      swaggerUi.setup(swaggerSpecs, swaggerOptions),
    );
  }

  addRoute(route) {
    this.routes.push(route);
  }

  configureRoutes(apiBasePath) {
    this.routes.forEach((route) => this.app.use(apiBasePath, route));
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
