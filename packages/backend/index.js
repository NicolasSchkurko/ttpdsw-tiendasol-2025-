import "dotenv/config";
import express from "express";
import { Server } from "./server.js";
import { configuredRoutes, apiBasePath } from "./container.js"; // Importamos las rutas

// Creamos la instancia de la aplicación Express
const app = express();

// Configuramos el puerto desde las variables de entorno o usamos 3000 por defecto
const port = process.env.PORT || 3000;

// Creamos la instancia de nuestro servidor
const server = new Server(app, port);

// Añadimos las rutas que importamos del contenedor
configuredRoutes.forEach((route) => server.addRoute(route));

// Configuramos las rutas en Express y lanzamos el servidor
server.configureRoutes(apiBasePath);
server.launch();
