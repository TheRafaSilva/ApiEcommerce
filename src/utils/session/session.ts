import { AuthRepository } from "../../repository/auth.repository.js";
import { HashedLogin, randomBytesSync } from "../createHash.js";

export class SessionService extends AuthRepository {
  async session({ user_id }: { user_id: number }) {
    const sid = (await randomBytesSync(32)).toString("base64url");
    console.log(sid);
    const sid_hash = await new HashedLogin(sid).sid_hash();
    const expires_ms = Date.now() + 60 * 60 * 24 * 15 * 1000;
    const insertSession = this.insertSession({
      sid_hash,
      user_id: user_id,
      ua: "125",
      ip: "127",
      expires: expires_ms,
    });

    return {
      sid,
    };
  }
}
