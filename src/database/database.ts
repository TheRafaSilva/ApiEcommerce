import { DatabaseSync } from "node:sqlite";
import { tabelaApi } from "./tables.js";

export class DataBase {
  db = new DatabaseSync("./db.sqlite");

  tables() {
    this.db.exec(tabelaApi);
  }
}
