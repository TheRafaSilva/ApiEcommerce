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
    
      SELECT "slug","nome","preco","descricao","foto" FROM "products" WHERE "slug" = ?
      
    `,
      )
      .get(slug) as {
      slug: string;
      nome: string;
      preco: string;
      descricao: string;
      foto: string;
    } | undefined;
  }
}
