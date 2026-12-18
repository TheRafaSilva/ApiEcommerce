import type { Context, Next } from "hono";
import { getCookie } from "hono/cookie";
import { HashedLogin } from "../utils/createHash.js";
import { AuthRepository } from "../repository/auth.repository.js";

const query = new AuthRepository();
export const AuthMiddleware = async (c: Context, next: Next) => {
  const cookie = getCookie(c, "__sid");

  if (!cookie) {
    c.status(409);
    return c.json({ message: "Não autorizado" });
  }
  const hash = await new HashedLogin(cookie).sid_hash();
  const selectUserSession = query.selectUserHash({ sid_hash: hash });

  const dataNow = Date.now();

  if (dataNow > +selectUserSession.expires * 1000) {
    const revoked = query.insertRevokedSession({ sid_hash: hash });
    if (revoked.changes) {
      c.status(409);
      return c.json({ message: "Sessão expirada" });
    }
  }

  if (selectUserSession.revoked === 1) {
    c.status(409);
    return c.json({ message: "Sessão expirada" });
  }

  c.set("usuario", {
    userData: selectUserSession,
  });

  await next();
};
