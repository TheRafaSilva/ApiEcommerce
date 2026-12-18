import { Hono } from "hono";
import { ProductsRoutes } from "./routes/products.js";
import { serve } from "@hono/node-server";
import { DataBase } from "./database/database.js";
import { AuthRoutes } from "./routes/auth.routes.js";

const hono = new Hono();

new ProductsRoutes(hono).middlewares();
new ProductsRoutes(hono).routes();
new AuthRoutes(hono).routes();

new DataBase().tables();

serve(
  {
    fetch: hono.fetch,
    port: 3000,
  },
  (info) => {
    console.log("servidor rodando", info.port);
  },
);

export default hono;
