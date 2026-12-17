import type { Hono } from "hono";
import { AuthService } from "../services/auth.service.js";

export class AuthRoutes {
  app: Hono;
  service = new AuthService();
  constructor(app: Hono) {
    this.app = app;
  }

  routes() {
    this.app.post("/auth/user", this.service.handler.postUser);
    this.app.post("/auth/login", this.service.handler.postLogin);
    this.app.get("/auth/user", this.service.handler.getLogin);
  }
}
