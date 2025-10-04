// src/container.js

import { PedidoController } from "./controllers/pedidoController.js";
import { PedidoService } from "./services/pedidoService.js";
import { PedidoRepository } from "./models/repositories/pedidoRepository.js";
import { UsuarioRepositorio } from "./models/repositories/usuarioRepository.js";
import { ProductoRepository } from "./models/repositories/productoRepository.js";

import routes from "./routes/routes.js";

const [pedidoRoutes, usuarioRoutes] = routes;

// --- 1. Creación de Repositorios ---
const pedidoRepository = new PedidoRepository();
const usuarioRepository = new UsuarioRepositorio();
const productoRepository = new ProductoRepository();

pedidoRepository.connectDB()
usuarioRepository.connectDB()
productoRepository.connectDB()

// --- 2. Creación de Servicios ---
const pedidoService = new PedidoService(
  pedidoRepository,
  usuarioRepository,
  productoRepository,
);

// --- 3. Creación de Controladores ---
const pedidoController = new PedidoController(pedidoService);

// --- 4. Creación de Rutas ---
const configuredRoutes = [
  pedidoRoutes(pedidoController),
  usuarioRoutes(pedidoController), // Ambas rutas usan el mismo controlador
];

export { configuredRoutes };
