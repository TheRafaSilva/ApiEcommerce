import type { Context } from "hono";
import { ProductsRepository } from "../repository/products.repository.js";
import { randomBytes } from "node:crypto";
import type { constants } from "node:buffer";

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

      const { userData } = c.get("usuario");
      const randomLeters = randomBytes(6).toString("hex");

      const changeRow = this.query.insertProduct({
        user_id: userData.id,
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
    postBuyProduct: async (c: Context) => {
      const slug = c.req.param("slug");

      const { userData } = c.get("usuario");

      if (!slug) {
        c.status(400);
        return c.json({ message: "Forneça um slug" });
      }

      const productId = this.query.selectProduct({ slug });

      if (!productId) {
        c.status(404);
        return c.json({ message: "Produto não encontrado" });
      }

      const productUserId = this.query.selectProductUserId({
        user_id: productId.user_id,
        slug: slug,
      });
      console.log(productUserId);

      if (userData.id === productUserId?.user_id) {
        c.status(400);
        return c.json({ message: "Erro ao comprar produto" });
      }

      if (!productUserId?.slug) {
        return;
      }

      const productBuy = this.query.selectProductBuy({
        slug: productUserId?.slug,
      });

      if (productBuy?.id) {
        c.status(409);
        return c.json({ message: "Produto já foi comprado" });
      }

      if (!productUserId) {
        c.status(400);
        return c.json({ message: "Erro ao selecionar produto" });
      }

      console.log(productUserId);
      const insertProductBuy = this.query.insertProductBuy({
        product_id: productUserId?.product_id,
        vendor_id: productUserId.user_id,
        buy_user_id: userData.id,
      });

      const insertProductSell = this.query.insertProductSell({
        product_id: productUserId?.product_id,
        vendor_id: productUserId.user_id,
        buy_user_id: userData.id,
      });

      if (!insertProductBuy.changes) {
        c.status(400);
        console.log("hello world");
        return c.json({ message: "Erro ao comprar produto" });
      }
      if (!insertProductSell.changes) {
        c.status(400);
        return c.json({ message: "Erro ao inser produto venda produto" });
      }

      return c.json({ message: "Transação concluida" });
    },
    getProductsBuy: async (c: Context) => {
      const { userData } = c.get("usuario");
      const products = this.query.selectProductsBuy({ user_id: userData.id });

      c.status(200);
      return c.json({ products });
    },
    getProductSell: async (c: Context) => {
      const { userData } = c.get("usuario");
      console.log(userData);
      const products = this.query.selectProductsSell({ user_id: userData.id });

      c.status(200);
      return c.json({ products });
    },
  };
}
