let urlBackend = "http://localhost:3000/api"; // 1. Valor por defecto (Tu local)

try {
  // 2. Intentamos leer la variable de Vercel/Node
  // Si esto falla porque "process" no existe, saltará al catch y no romperá nada.
  if (process.env.REACT_APP_API_URL) {
    urlBackend = process.env.REACT_APP_API_URL;
  }
} catch (error) {
  // 3. Si explota, simplemente ignoramos el error y seguimos usando localhost.
  console.log("Entorno local detectado (o process.env no disponible). Usando:", urlBackend);
}

export const API_URL = urlBackend;