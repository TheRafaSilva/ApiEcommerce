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
        FOREIGN KEY ("user_id") REFERENCES "users" ("id")

    ) STRICT;
    CREATE TABLE IF NOT EXISTS "productsBuy" (
        "id" INTEGER NOT NULL PRIMARY KEY,
        "product_id" INTEGER NOT NULL UNIQUE,
        "created" TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY ("product_id") REFERENCES "products"("id"),
        FOREIGN KEY ("product_id") REFERENCES "users"("id")
    ) STRICT;
    CREATE TABLE IF NOT EXISTS "productsSell" (
        "id" INTEGER NOT NULL PRIMARY KEY,
        "product_id" INTEGER NOT NULL UNIQUE,
        "created" TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY ("product_id") REFERENCES "products"("id"),
        FOREIGN KEY ("product_id") REFERENCES "users"("id")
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
        FOREIGN KEY ("id") REFERENCES "users"("id")
    )STRICT;

`;
