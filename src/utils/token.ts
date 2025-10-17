import jwt, { type JwtPayload } from "jsonwebtoken";
import ms from "ms";
import { config } from "../config/config";

export const generateToken = (
  payload: JwtPayload,
  expiresIn: ms.StringValue = "1h" as ms.StringValue
) => {
  return jwt.sign(payload, config.jwtSecret, { expiresIn });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, config.jwtSecret);
};
