import swaggerUi from "swagger-ui-express";
import { swaggerSpecs } from "../swaggerConfig.js";

/**
 * Configura la documentación de la API con Swagger.
 * @param {object} app - La instancia de la aplicación Express.
 */
export function setupSwagger(app) {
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
