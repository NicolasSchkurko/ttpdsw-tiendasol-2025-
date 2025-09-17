import "dotenv/config";
import express from "express";
import dotenv from "dotenv";
import { Server } from "./server.js";
import routes from "./routes/routes.js";

import { PedidoController } from "./controllers/pedidoController.js";
import { PedidoService } from "./services/pedidoService.js";
import { PedidoRepository } from "./models/repositories/pedidoRepository.js";
import { UsuarioRepositorio } from "./models/repositories/usuarioRepository.js";
import { ProductoRepository } from "./models/repositories/productoRepository.js";

const app = express();
app.use(express.json());

// Configuramos el puerto
const port = process.env.PORT || 3000;
dotenv.config();

// Se envía al server el puerto
const server = new Server(app, port);

// Se crean las instancias de CADA repositorio.
const pedidoRepository = new PedidoRepository();
const usuarioRepository = new UsuarioRepositorio();
const productoRepository = new ProductoRepository();

// Se inyectan TODOS los repositorios al constructor del servicio.
const pedidoService = new PedidoService(
  pedidoRepository,
  usuarioRepository,
  productoRepository,
);

// Se inyecta el servicio al controlador.
const pedidoController = new PedidoController(pedidoService);

app.get("/health-check", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/test-logger", (req, res) => {
  res.json({ loggerCalled: req.loggerCalled });
});

server.setController(PedidoController, pedidoController);

routes.forEach((route) => server.addRoute(route));
server.configureRoutes();
server.launch();
