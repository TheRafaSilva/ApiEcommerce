import type { Context } from "hono";
import { AuthRepository } from "../repository/auth.repository.js";
import { SessionService } from "../utils/session/session.js";
import argon2 from "argon2";

export class AuthService {
  query = new AuthRepository();
  session = new SessionService();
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

      const hashPassword = await argon2.hash(password);
      const user = this.query.insertUser({
        name,
        email,
        password: hashPassword,
      });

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
    postLogin: async (c: Context) => {
      const { email, password }: Record<string, any> = await c.req.json();

      const user = this.query.selectUser({ email: email });
      if (!user) {
        c.status(404);
        return c.json({ message: "Dados incorretos" });
      }
      const isValid = await argon2.verify(user?.password, password);

      console.log(isValid);
      if (!isValid) {
        c.status(404);
        return c.json({ message: "Dados incorretos" });
      }

      const selectUser = this.query.selectUserLogin({
        email,
        password: user.password,
      });

      if (!selectUser) {
        c.status(404);
        return c.json({ message: "Dados incorretos" });
      }

      const sessionInsert = await this.session.session({
        user_id: selectUser.id,
      });

      c.status(201);
      return c.json({ message: "Login feito" });
    },
  };
}
