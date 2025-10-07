import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Mi API de E-commerce",
      version: "1.0.0",
      description: "Documentación de la API para el proyecto de e-commerce.",
    },
    servers: [
      {
        url: "http://localhost:3000/api", // Cambia esto por la URL de tu servidor
      },
    ],
  },
  // La ruta a los archivos que contienen la documentación de la API (tus controllers o routers)
  apis: ["./routes/pedidoRoutes.js", "./routes/productoRoutes.js", "./routes/usuarioRoutes.js"],
};

export const swaggerSpecs = swaggerJsdoc(options);
