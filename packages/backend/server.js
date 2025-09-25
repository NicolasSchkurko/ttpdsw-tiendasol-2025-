import express from "express";

export class Server {
  routes = [];

  constructor(app, port) {
    this.app = app;
    this.port = port;
    this.app.use(express.json());
  }

  addRoute(route) {
    this.routes.push(route);
  }

  configureRoutes() {
    this.routes.forEach((route) => this.app.use(route));
  }

  launch() {
    this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }
}
