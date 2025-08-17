
import CryptoJS from "crypto-js";

export function encryptPassword(password: string): string {
  const secretKey = process.env.NEXT_PUBLIC_SECRET_KEY || "default_secret";
  return CryptoJS.AES.encrypt(password, secretKey).toString();
}
