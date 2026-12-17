export const tabelaApi = /*SQL */ `

    CREATE TABLE IF NOT EXISTS "products" (
        "id" INTEGER NOT NULL PRIMARY KEY,
        "user_id" INTEGER NOT NULL,
        "slug" TEXT NOT NULL,
        "nome" TEXT NOT NULL,
        "preco" TEXT NOT NULL,
        "descricao" TEXT NOT NULL,
        "foto" TEXT NOT NULL,
        "created" TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE

    ) STRICT;
    CREATE TABLE IF NOT EXISTS "productsBuy" (
        "id" INTEGER NOT NULL PRIMARY KEY,
        "product_id" INTEGER NOT NULL UNIQUE,
        "vendor_id" INTEGER NOT NULL,
        "buy_user_id" INTEGER NOT NULL,
        "created" TEXT DEFAULT CURRENT_TIMESTAMP,
        UNIQUE("vendor_id","product_id"),
        UNIQUE("buy_user_id","product_id"),
        FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE,
        FOREIGN KEY ("vendor_id") REFERENCES "users"("id") ON DELETE CASCADE,
        FOREIGN KEY ("buy_user_id") REFERENCES "users"("id") ON DELETE CASCADE,
        FOREIGN KEY ("product_id") REFERENCES "users"("id") ON DELETE CASCADE
    ) STRICT;
    CREATE TABLE IF NOT EXISTS "productsSell" (
        "id" INTEGER NOT NULL PRIMARY KEY,
        "product_id" INTEGER NOT NULL UNIQUE,
        "created" TEXT DEFAULT CURRENT_TIMESTAMP,
        "vendor_id" INTEGER NOT NULL,
        "buy_user_id" INTEGER NOT NULL,
        UNIQUE("vendor_id","product_id"),
        UNIQUE("buy_user_id","product_id"),
        FOREIGN KEY ("vendor_id") REFERENCES "users"("id") ON DELETE CASCADE,
        FOREIGN KEY ("buy_user_id") REFERENCES "users"("id") ON DELETE CASCADE,
        FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE,
        FOREIGN KEY ("product_id") REFERENCES "users"("id") ON DELETE CASCADE
    ) STRICT;
    CREATE TABLE IF NOT EXISTS "users" (
        "id" INTEGER NOT NULL PRIMARY KEY,
        "name" TEXT NOT NULL,
        "email" TEXT NOT NULL UNIQUE,
        "password" TEXT NOT NULL,
        UNIQUE("password","email")
    )STRICT;
    CREATE TABLE IF NOT EXISTS "address" (
        "id" INTEGER NOT NULL PRIMARY KEY,
        "cep" TEXT,
        "rua" TEXT,
        "numero" TEXT,
        "bairro" TEXT,
        "cidade" TEXT,
        "estado" TEXT,
        FOREIGN KEY ("id") REFERENCES "users"("id") ON DELETE CASCADE
    )STRICT;
    CREATE TABLE IF NOT EXISTS "session" (
        "id" INTEGER NOT NULL PRIMARY KEY,
        "sid_hash" BLOB NOT NULL,
        "user_id" INTEGER NOT NULL,
        "ip" TEXT,
        "ua" TEXT,
        "expires" TEXT NOT NULL,
        "revoked" INTEGER DEFAULT 0  CHECK ( "revoked" IN (0,1))
    )STRICT;

`;
