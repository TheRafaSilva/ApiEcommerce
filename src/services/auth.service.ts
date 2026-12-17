import type { Context } from "hono";
import { AuthRepository } from "../repository/auth.repository.js";
import { SessionService } from "../utils/session/session.js";
import { getCookie } from "hono/cookie";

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
    postLogin: async (c: Context) => {
      const { email, password }: Record<string, any> = await c.req.json();

      const selectUser = this.query.selectUserLogin({ email, password });

      if (!selectUser) {
        c.status(404);
        return c.json({ message: "Dados incorretos" });
      }

      const revoke = this.query.revokedAllSession({ user_id: selectUser.id });

      const sessionInsert = await this.session.session({
        user_id: selectUser.id,
      });

      c.status(201);
      return c.json({ message: "Login feito" });
    },
    getLogin: async (c: Context) => {
      const cookieSid = getCookie(c, "__sid");

      if (!cookieSid) {
        c.status(409);
        return c.json({ message: "Usuário não autorizado" });
      }

      const user = await this.session.getSession({ sid: cookieSid });

      c.status(200);
      return c.json({ user });
    },
  };
}
