import jwt from "jsonwebtoken";
import { env } from "../config/env";

export function signAccess(payload: object) {
  return jwt.sign(payload, env.accessSecret, { expiresIn: "15m" });
}

export function signRefresh(payload: object) {
  return jwt.sign(payload, env.refreshSecret, { expiresIn: "7d" });
}
