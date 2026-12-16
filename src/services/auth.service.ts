import type { Context } from "hono";
import { AuthRepository } from "../repository/auth.repository.js";

export class AuthService {
  query = new AuthRepository();
  handler = {
    postUser: async (c: Context) => {
      const {
        name,
        email,
        password,
        cep,
        rua,
        numero,
        bairro,
        cidade,
        estado,
      }: Record<string, any> = await c.req.json();

      const user = this.query.insertUser({ name, email, password });

      const selectUser = this.query.selectUser({ email });

      if (!selectUser) {
        c.status(400);
        return c.json({ message: "Erro ao pegar usuário" });
      }

      const insertAddress = this.query.insertAddress({
        user_id: selectUser.id,
        cep,
        rua,
        numero,
        bairro,
        cidade,
        estado,
      });

      c.status(201);
      return c.json({ message: "Post user" });
    },
  };
}
