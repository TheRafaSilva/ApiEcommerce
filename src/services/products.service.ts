import type { Context } from "hono";
import { ProductsRepository } from "../repository/products.repository.js";

export class ProductsService {
  db = new ProductsRepository();
  handler = {
    getProducts: async (c: Context) => {
      return c.json({ message: "Post products" });
    },
  };
}
