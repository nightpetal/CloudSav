import bcrypt from "bcrypt";

const SALT_ROUNDS = Number(process.env.SALT_ROUNDS) || 10;

export class PasswordUtil {
  static async hash(password: string): Promise<string> {
    if (!password) {
      throw new Error("Password is required");
    }
    return bcrypt.hash(password, SALT_ROUNDS);
  }

  static async compare(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    if (!password || !hashedPassword) {
      return false;
    }

    return bcrypt.compare(password, hashedPassword);
  }
}
