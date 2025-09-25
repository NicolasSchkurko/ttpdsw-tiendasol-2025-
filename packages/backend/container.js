// src/container.js

import { PedidoController } from "./controllers/pedidoController.js";
import { PedidoService } from "./services/pedidoService.js";
import { PedidoRepository } from "./models/repositories/pedidoRepository.js";
import { UsuarioRepositorio } from "./models/repositories/usuarioRepository.js";
import { ProductoRepository } from "./models/repositories/productoRepository.js";
import { UsuarioService } from "./services/usuarioService.js";
import { UsuarioController } from "./controllers/usuarioController.js";

import routes from "./routes/routes.js";
const [pedidoRoutes, usuarioRoutes] = routes;

// --- 1. Creación de Repositorios ---
const pedidoRepository = new PedidoRepository();
const usuarioRepository = new UsuarioRepositorio();
const productoRepository = new ProductoRepository();

// --- 2. Creación de Servicios ---
const pedidoService = new PedidoService(
  pedidoRepository,
  usuarioRepository,
  productoRepository,
);

const usuarioService = new UsuarioService(
  usuarioRepository,
  pedidoRepository
);


// --- 3. Creación de Controladores ---
const pedidoController = new PedidoController(pedidoService);
const usuarioController = new UsuarioController(usuarioService);

// --- 4. Creación de Rutas ---
const configuredRoutes = [
  pedidoRoutes(pedidoController),
  // Se pasa la INSTANCIA, no la CLASE
  usuarioRoutes(usuarioController),
];

export { configuredRoutes };
