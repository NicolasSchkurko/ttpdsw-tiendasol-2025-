// src/container.js

import { PedidoController } from "./controllers/pedidoController.js";
import { UsuarioController } from "./controllers/usuarioController.js";
import { ProductoController } from "./controllers/productoController.js";

import { PedidoService } from "./services/pedidoService.js";
import { UsuarioService } from "./services/usuarioService.js";
import { ProductoService } from "./services/productoService.js";

import { PedidoRepository } from "./models/repositories/pedidoRepository.js";
import { UsuarioRepositorio } from "./models/repositories/usuarioRepository.js";
import { ProductoRepository } from "./models/repositories/productoRepository.js";
import { UsuarioService } from "./services/usuarioService.js";
import { UsuarioController } from "./controllers/usuarioController.js";

import routes from "./routes/routes.js";

const [pedidoRoutes, usuarioRoutes, productoRoutes] = routes;

// --- 1. Crear los Repositorios ---
const pedidoRepository = new PedidoRepository();
const usuarioRepository = new UsuarioRepositorio();
const productoRepository = new ProductoRepository();

// --- 2. Conectar a la Base de Datos ---
pedidoRepository.connectDB();
usuarioRepository.connectDB();
productoRepository.connectDB();

// --- 2. Crear los Servicios ---
const pedidoService = new PedidoService(
  pedidoRepository,
  usuarioRepository,
  productoRepository,
);
const usuarioService = new UsuarioService(usuarioRepository, pedidoRepository);
const productoService = new ProductoService(productoRepository, usuarioRepository);

// --- 3. Crear los Controladores ---
const pedidoController = new PedidoController(pedidoService);
const usuarioController = new UsuarioController(usuarioService);
const productoController = new ProductoController(productoService);

// --- 4. Configurar las Rutas ---
const configuredRoutes = [
  pedidoRoutes(pedidoController),
  usuarioRoutes(usuarioController),
  productoRoutes(productoController),
];

export { configuredRoutes };

