import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Tienda Sol",
      version: "1.1.0",
      description: "Documentación de la API Tienda Sol",
    },
    servers: [
      {
        url: "http://localhost:3000/api", // RUTA BASE DE LA API
      },
    ],
  },
  // La ruta a los archivos que contienen la documentación de la API (tus controllers o routers)
  apis: [
    "./routes/pedidoRoutes.js",
    "./routes/productoRoutes.js",
    "./routes/usuarioRoutes.js",
    "./routes/notificacionesRoutes.js",
  ],
};

export const swaggerSpecs = swaggerJsdoc(options);
