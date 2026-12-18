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
        SELECT "id","password" FROM "users" WHERE "email" = ?
        
    `,
      )
      .get(email) as { id: number; password: string } | undefined;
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
  selectUserLogin({ email, password }: { email: string; password: string }) {
    return this.db
      .prepare(
        /*SQL */ `
    
      SELECT "id" FROM "users" WHERE "email" = ? AND "password" = ?
      
      
    `,
      )
      .get(email, password) as { id: number };
  }
  insertSession({
    sid_hash,
    user_id,
    ip,
    ua,
    expires,
  }: {
    sid_hash: any;
    user_id: number;
    ip: string;
    ua: string;
    expires: number;
  }) {
    return this.db
      .prepare(
        /*SQL */ `
    
      INSERT INTO "session" (
        "sid_hash",
        "user_id",
        "ip",
        "ua",
        "expires"
      )
      VALUES (
        ?,?,?,?,?
      )
      
      `,
      )
      .run(sid_hash, user_id, ip, ua, Math.floor(expires / 1000));
  }
  selectUserHash({ sid_hash }: { sid_hash: Buffer }) {
    return this.db
      .prepare(
        /*SQL */ `
    
      SELECT "s"."revoked","s"."expires","u"."email","u"."name","u"."id" FROM "session" AS "s" INNER JOIN "users" AS "u" ON "u"."id" = "s"."user_id" WHERE "sid_hash" = ?
      
      
    `,
      )
      .get(sid_hash) as {
      revoked: number;
      expires: string;
      email: string;
      name: string;
      id: number;
    };
  }
  insertRevokedSession({ sid_hash }: { sid_hash: Buffer }) {
    return this.db
      .prepare(
        /*SQL */ `
    
      UPDATE "session" SET "revoked" = 1 WHERE "sid_hash" = ?
      
    `,
      )
      .run(sid_hash);
  }
}
