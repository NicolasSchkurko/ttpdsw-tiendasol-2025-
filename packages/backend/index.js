import "dotenv/config";
import express from "express";
import dotenv from "dotenv";
import { Server } from "./server.js";
import routes from "./routes/routes.js";

import { PedidoController } from "./controllers/pedidoController.js";
import { PedidoService } from "./services/pedidoService.js";
import { PedidoRepository } from "./models/repositories/pedidoRepository.js";

const app = express();
app.use(express.json());

// Configuramos el puerto con el .env
const port = process.env.PORT || 3000;
dotenv.config();

// Se envía al server el puerto
const server = new Server(app, port);

const pedidoRepository = new PedidoRepository();
const pedidoService = new PedidoService(pedidoRepository);
const pedidoController = new PedidoController(pedidoService);

app.get("/health-check", (req, res) => {
  res.status(200).json({ status: "ok" });
});

server.setController(PedidoController, pedidoController);

routes.forEach((route) => server.addRoute(route));
server.configureRoutes();
server.launch();
