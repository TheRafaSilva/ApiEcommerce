import { DataBase } from "../database/database.js";

export class AuthRepository extends DataBase {
  insertUser({
    name,
    email,
    password,
  }: {
    name: string;
    email: string;
    password: string;
  }) {
    return this.db
      .prepare(
        /*SQL */ `
            
        
            INSERT OR IGNORE INTO "users" (
                "name","email","password"
            )
            VALUES (?,?,?)
            
        `,
      )
      .run(name, email, password);
  }
  selectUser({ email }: { email: string }) {
    return this.db
      .prepare(
        /*SQL */ `    
        SELECT "id" FROM "users" WHERE "email" = ?
        
    `,
      )
      .get(email) as { id: number } | undefined;
  }
  insertAddress({
    user_id,
    cep,
    rua,
    numero,
    bairro,
    cidade,
    estado,
  }: {
    user_id: number;
    cep: string;
    rua: string;
    numero: string;
    bairro: string;
    cidade: string;
    estado: string;
  }) {
    return this.db
      .prepare(
        /*SQL */ `
        
    
        INSERT OR IGNORE INTO "address"
        ("id","cep","rua","numero","bairro","cidade","estado")
        VALUES (
            ?,?,?,?,?,?,?
        )
        
        
    `,
      )
      .run(user_id, cep, rua, numero, bairro, cidade, estado);
  }
}
