import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config";

export interface IJwtPayload extends JwtPayload {
  id: number;
  role: string;
}

const generateToken = (payload: IJwtPayload) => {
  return jwt.sign(payload, config.jwt_secret as string, {
    expiresIn: "1d",
  });
};

const verifyToken = (token: string): IJwtPayload => {
  return jwt.verify(token, config.jwt_secret as string) as IJwtPayload;
};

export const jwtHelpers = {
  generateToken,
  verifyToken,
};