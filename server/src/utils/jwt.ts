import jwt, { Secret } from 'jsonwebtoken';
import { env } from '../config/env';

const accessSecret: Secret = env.JWT_ACCESS_SECRET;
const refreshSecret: Secret = env.JWT_REFRESH_SECRET;

export const signToken = (payload: { userId: string; email: string }): string => {
  return jwt.sign(payload, accessSecret, { expiresIn: env.JWT_ACCESS_EXPIRY as jwt.SignOptions['expiresIn'] });
};

export const verifyToken = (token: string): { userId: string; email: string } => {
  return jwt.verify(token, accessSecret) as { userId: string; email: string };
};

export const signRefreshToken = (payload: { userId: string; email: string }): string => {
  return jwt.sign(payload, refreshSecret, { expiresIn: env.JWT_REFRESH_EXPIRY as jwt.SignOptions['expiresIn'] });
};

export const verifyRefreshToken = (token: string): { userId: string; email: string } => {
  return jwt.verify(token, refreshSecret) as { userId: string; email: string };
};
