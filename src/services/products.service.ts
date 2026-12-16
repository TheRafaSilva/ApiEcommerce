import type { Context } from "hono";
import { ProductsRepository } from "../repository/products.repository.js";
import { randomBytes } from "node:crypto";

export class ProductsService {
  query = new ProductsRepository();
  handler = {
    getProducts: async (c: Context) => {
      const products = this.query.selectProducts();

      return c.json({ products });
    },
    postProducts: async (c: Context) => {
      const { name, price, description, foto }: Record<string, any> =
        await c.req.json();

      const randomLeters = randomBytes(6).toString("hex");

      const changeRow = this.query.insertProduct({
        user_id: 1,
        slug: `${name}_${randomLeters}`,
        nome: name,
        preco: price,
        descricao: description,
        foto,
      });

      if (!changeRow?.changes) {
        c.status(400);
        return c.json({ status: 400, message: "Erro ao criar produto" });
      }

      c.status(201);
      return c.json({ message: "Produto criado" });
    },
    getProduct: async (c: Context) => {
      const slug = c.req.param("slug");

      if (!slug) {
        c.status(400);
        return c.json({ status: 400, message: "Forneça um slug" });
      }

      const product = this.query.selectProduct({ slug: slug });

      if (!product) {
        c.status(404);
        return c.json({ status: 404, message: "Produto não encontrado" });
      }

      c.status(200);
      return c.json({ product });
    },
  };
}
