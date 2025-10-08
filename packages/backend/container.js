import { PedidoController } from "./controllers/pedidoController.js";
import { UsuarioController } from "./controllers/usuarioController.js";
import { ProductoController } from "./controllers/productoController.js";
import { NotificacionController } from "./controllers/notificacionesController.js";

import { PedidoService } from "./services/pedidoService.js";
import { UsuarioService } from "./services/usuarioService.js";
import { ProductoService } from "./services/productoService.js";
import { NotificacionService } from "./services/notificacionService.js";

import { PedidoRepository } from "./models/repositories/pedidoRepository.js";
import { UsuarioRepository } from "./models/repositories/usuarioRepository.js";
import { ProductoRepository } from "./models/repositories/productoRepository.js";
import { NotificacionRepository } from "./models/repositories/notificacionRepository.js";

import routes from "./routes/routes.js";
import dotenv from "dotenv";

dotenv.config();
const mongoUri = process.env.DB_USERS_URI;
const apiBasePath = process.env.API_BASE_PATH || "/api";

// --- 1. Crear los Repositorios ---
const pedidoRepository = new PedidoRepository();
const usuarioRepository = new UsuarioRepository();
const productoRepository = new ProductoRepository();
const notificacionRepository = new NotificacionRepository();

// --- 2. Conectar a la Base de Datos ---
await pedidoRepository.connectDB(mongoUri);
await usuarioRepository.connectDB(mongoUri);
await productoRepository.connectDB(mongoUri);
await notificacionRepository.connectDB(mongoUri);

// --- 3. Crear los Servicios ---
const notificacionService = new NotificacionService(notificacionRepository);
const usuarioService = new UsuarioService(usuarioRepository, notificacionService);
const productoService = new ProductoService(productoRepository, usuarioService);
const pedidoService = new PedidoService(
  pedidoRepository,
  usuarioService,
  productoService,
  notificacionService,
);

// --- 4. Crear los Controladores ---
const pedidoController = new PedidoController(pedidoService);
const usuarioController = new UsuarioController(usuarioService);
const productoController = new ProductoController(productoService);
const notificacionController = new NotificacionController(notificacionService);

// --- 5. Configurar las Rutas ---
const [pedidoRoutes, usuarioRoutes, productoRoutes, notificacionRoutes] = routes;

const configuredRoutes = [
  pedidoRoutes(pedidoController, apiBasePath),
  usuarioRoutes(usuarioController, apiBasePath),
  productoRoutes(productoController, apiBasePath),
  notificacionRoutes(notificacionController, apiBasePath),
];

export { configuredRoutes };
