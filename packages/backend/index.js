import "dotenv/config";
import express from "express";
import cors from "cors"; 
import { Server } from "./server.js";
import { configuredRoutes, apiBasePath } from "./container.js";

const app = express();

const whitelist = [
    process.env.FRONTEND_URL, // La URL del frontend
    'http://localhost:4000'   // Tu Backend local (por si usas Postman o tests locales)
];

const corsOptions = {
    origin: function (origin, callback) {
        // A. Permitir peticiones sin origen (como llamadas servidor-servidor o Postman)
        if (!origin) {
            return callback(null, true);
        }

        // B. Verificar estrictamente si el origen está en la whitelist
        if (whitelist.includes(origin)) {
            callback(null, true); // ¡Pasa!
        } else {
            // C. Si no está en la lista (o la variable FRONTEND_URL está vacía), BLOQUEA.
            callback(new Error(`Bloqueado por CORS. Origen no permitido: ${origin}`));
        }
    }
};

// Aplicar la configuración
app.use(cors(corsOptions));

const port = process.env.PORT || 3000;

const server = new Server(app, port);

configuredRoutes.forEach((route) => server.addRoute(route));

server.configureRoutes(apiBasePath);
server.launch();