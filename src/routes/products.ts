import type { Hono } from "hono";
import { ProductsService } from "../services/products.service.js";
import { AuthMiddleware } from "../middlewares/auth.middleware.js";

export class ProductsRoutes {
  app: Hono;
  sertvice = new ProductsService();
  constructor(app: Hono) {
    this.app = app;
  }

  routes() {
    this.app.get("/products", async (c) =>
      this.sertvice.handler.getProducts(c),
    );
    this.app.post("/product/post", this.sertvice.handler.postProducts);
    this.app.get("/product/:slug", this.sertvice.handler.getProduct);
    this.app.post("/product/buy/:slug", this.sertvice.handler.postBuyProduct);
    this.app.get("/products/buy", this.sertvice.handler.getProductsBuy);
    this.app.get("/products/sell", this.sertvice.handler.getProductSell);
  }
  middlewares() {
    this.app.use("/product/post", async (c, next) => {
      return await AuthMiddleware(c, next);
    });
    this.app.use("/product/buy/:slug", async (c, next) => {
      return await AuthMiddleware(c, next);
    });
    this.app.use("/products/buy", async (c, next) => {
      return await AuthMiddleware(c, next);
    });
    this.app.use("/products/sell", async (c, next) => {
      return await AuthMiddleware(c, next);
    });
  }
}
