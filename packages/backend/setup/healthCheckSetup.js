/**
 * Configura el endpoint de health check.
 * @param {object} app - La instancia de la aplicación Express.
 */
export function setupHealthCheck(app) {
  app.get("/health-check", (req, res) => {
    res.status(200).json({
      status: "ok",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    });
  });
}
