import { createHash, randomBytes } from "crypto";
import { promisify } from "util";

export const randomBytesSync = promisify(randomBytes);

export class HashedLogin {
  msg: string;
  constructor(msg: string) {
    this.msg = msg;
  }

  async sid_hash() {
    const hash = await createHash("sha256").update(this.msg).digest();
    return hash;
  }
}
