import { DataBase } from "../database/database.js";

export class ProductsRepository extends DataBase {
  insertProduct({
    user_id,
    slug,
    nome,
    preco,
    descricao,
    foto,
  }: {
    user_id: number;
    slug: string;
    nome: string;
    preco: string;
    descricao: string;
    foto: string;
  }) {
    try {
      return this.db
        .prepare(
          /*SQL */ `
    
      INSERT OR IGNORE INTO "products" (
        "user_id","slug","nome",
        "preco","descricao","foto"
      )
      VALUES (
        ?,?,?,?,?,?
      )
      
      `,
        )
        .run(user_id, slug, nome, preco, descricao, foto);
    } catch (err) {
      console.log(err);
    }
  }
  selectProducts() {
    return this.db
      .prepare(
        /*SQL */ `
    
      SELECT "slug","nome","preco","descricao","foto" FROM "products"
      
    `,
      )
      .all() as {
      slug: string;
      nome: string;
      preco: string;
      descricao: string;
      foto: string;
    }[];
  }
  selectProduct({ slug }: { slug: string }) {
    return this.db
      .prepare(
        /*SQL */ `
    
      SELECT "slug","nome","preco","descricao","foto","user_id" FROM "products" WHERE "slug" = ?
      
    `,
      )
      .get(slug) as
      | {
          slug: string;
          nome: string;
          preco: string;
          descricao: string;
          foto: string;
          user_id: number;
        }
      | undefined;
  }
  insertProductBuy({
    product_id,
    vendor_id,
    buy_user_id,
  }: {
    product_id: number;
    vendor_id: number;
    buy_user_id: number;
  }) {
    return this.db
      .prepare(
        /*SQL */ `
      
    
      INSERT OR IGNORE INTO "productsBuy" (
        "product_id","vendor_id","buy_user_id"
      )
      VALUES (?,?,?)
      
    `,
      )
      .run(product_id, vendor_id, buy_user_id);
  }
  selectProductUserId({ user_id, slug }: { user_id: number; slug: string }) {
    return this.db
      .prepare(
        /*SQL */ `
    
      SELECT "p"."id" AS "product_id","p"."slug", "u"."id" AS "user_id" FROM "products" AS "p" INNER JOIN 
      "users" AS "u" WHERE "p"."user_id" = "u"."id" AND "p"."user_id" = ? AND "p"."slug" = ?
    `,
      )
      .get(user_id, slug) as
      | { product_id: number; user_id: number; slug: string }
      | undefined;
  }
  selectProductBuy({ slug }: { slug: string }) {
    console.log(slug);
    return this.db
      .prepare(
        /*SQL */ `
      
    
      SELECT "pb"."id" FROM "productsBuy" AS "pb" INNER JOIN "products" AS "p" 
      ON "pb"."product_id" = "p"."id" WHERE "p"."slug" = ?
      
    `,
      )
      .get(slug) as { id: number };
  }
  insertProductSell({
    product_id,
    vendor_id,
    buy_user_id,
  }: {
    product_id: number;
    vendor_id: number;
    buy_user_id: number;
  }) {
    return this.db
      .prepare(
        /*SQL */ `
      
    
      INSERT OR IGNORE INTO "productsSell" (
        "product_id","vendor_id","buy_user_id"
      )
      VALUES (?,?,?)
      
    `,
      )
      .run(product_id, vendor_id, buy_user_id);
  }
  selectProductsBuy({ user_id }: { user_id: number }) {
    return this.db
      .prepare(
        /*SQL */ `
      
    
      SELECT "pb"."id","p"."slug","p"."preco","p"."nome", "u"."email" AS "vendedor_email" FROM "productsBuy" AS "pb" 
      INNER JOIN "products" AS "p"
      ON "pb"."product_id" = "p"."id"
      INNER JOIN "users" AS "u" 
      ON "u"."id" = "pb"."vendor_id" 
      AND "pb"."buy_user_id" = ?
      
    `,
      )
      .all(user_id) as [];
  }
  selectProductsSell({ user_id }: { user_id: number }) {
    return this.db
      .prepare(
        /*SQL */ `
    
      SELECT "a"."cep","a"."rua",
      "a"."numero","a"."bairro","a"."cidade","a"."estado"
      ,"u"."name","u"."email" AS "comprador",
      "p"."foto","p"."nome","p"."preco"
      
      FROM "productsSell" AS "ps" INNER JOIN "users" AS "u" ON 
      "ps"."buy_user_id" = "u"."id"
      LEFT JOIN "address" AS "a" ON "u"."id" = "ps"."buy_user_id"
      INNER JOIN "products" AS "p" ON "ps"."product_id" = "p"."id"
      WHERE "ps"."vendor_id" = ?
      
    `,
      )
      .all(user_id);
  }
}
