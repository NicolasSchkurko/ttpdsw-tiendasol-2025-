import swaggerJsdoc from "swagger-jsdoc";

// 1. Definimos el puerto (por si estamos en local)
const port = process.env.PORT || 3000;

// 2. Definimos la URL Base
// Si existe la variable de entorno SERVER_URL, úsala (Producción).
// Si no, usa localhost (Desarrollo).
const currentUrl = process.env.SERVER_URL || `http://localhost:${port}/api`;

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
        url: currentUrl, // <--- AQUÍ ESTÁ LA CLAVE
        description: "Servidor Principal",
      },
    ],
  },
  apis: [
    "./routes/pedidoRoutes.js",
    "./routes/productoRoutes.js",
    "./routes/usuarioRoutes.js",
    "./routes/notificacionesRoutes.js",
  ],
};

export const swaggerSpecs = swaggerJsdoc(options);