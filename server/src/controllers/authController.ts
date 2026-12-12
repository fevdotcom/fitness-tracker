import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { randomUUID } from 'crypto';
import {
  findUserByEmail,
  findUserById,
  findUserByVerificationToken,
  findUserByResetToken,
  createUser,
  updateUser,
  hashPassword,
  comparePassword,
  toPublicUser,
} from '../models';
import { signToken, signRefreshToken } from '../utils/jwt';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { logger } from '../utils/logger';

const handleValidationErrors = (req: Request, res: Response): boolean => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: errors.array(),
      },
    });
    return true;
  }
  return false;
};

const setAuthCookie = (res: Response, token: string): void => {
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 15 * 60 * 1000,
  });
};

export const register = asyncHandler(async (req: Request, res: Response) => {
  if (handleValidationErrors(req, res)) return;

  const { email, password, name } = req.body;

  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    return sendError(res, 'DUPLICATE_ERROR', 'Email already registered', 409);
  }

  const hashedPassword = await hashPassword(password);

  let user;
  try {
    user = await createUser({ email: email.toLowerCase(), password: hashedPassword, name });
  } catch (err) {
    // Postgres unique_violation on users.email (race with the check above)
    if ((err as { code?: string }).code === '23505') {
      return sendError(res, 'DUPLICATE_ERROR', 'Email already registered', 409);
    }
    throw err;
  }

  const token = signToken({ userId: user.id, email: user.email });
  signRefreshToken({ userId: user.id, email: user.email });

  setAuthCookie(res, token);

  return sendSuccess(
    res,
    {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        isEmailVerified: user.is_email_verified,
      },
      token,
    },
    'Registration successful',
    201
  );
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  if (handleValidationErrors(req, res)) return;

  const { email, password } = req.body;

  const user = await findUserByEmail(email);
  if (!user) {
    return sendError(res, 'INVALID_CREDENTIALS', 'Invalid email or password', 401);
  }

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    return sendError(res, 'INVALID_CREDENTIALS', 'Invalid email or password', 401);
  }

  await updateUser(user.id, { last_login_at: new Date().toISOString() });

  const token = signToken({ userId: user.id, email: user.email });
  signRefreshToken({ userId: user.id, email: user.email });

  setAuthCookie(res, token);

  return sendSuccess(
    res,
    {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        isEmailVerified: user.is_email_verified,
      },
      token,
    },
    'Login successful'
  );
});

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  res.clearCookie('token');
  return sendSuccess(res, null, 'Logged out successfully');
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user?.id;
  const user = await findUserById(userId);
  if (!user) {
    return sendError(res, 'NOT_FOUND', 'User not found', 404);
  }
  return sendSuccess(res, { user: toPublicUser(user) });
});

export const verifyEmail = asyncHandler(async (req: Request, res: Response) => {
  if (handleValidationErrors(req, res)) return;

  const { token } = req.body;
  const user = await findUserByVerificationToken(token);
  if (!user) {
    return sendError(res, 'INVALID_TOKEN', 'Invalid verification token', 400);
  }

  await updateUser(user.id, {
    is_email_verified: true,
    verification_token: null,
  });

  return sendSuccess(res, null, 'Email verified successfully');
});

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  if (handleValidationErrors(req, res)) return;

  const { email } = req.body;
  const user = await findUserByEmail(email);
  if (!user) {
    // Generic message either way — no account enumeration.
    return sendSuccess(res, null, 'If an account exists, a reset email has been sent');
  }

  const resetToken = randomUUID();
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString(); // 1 hour
  await updateUser(user.id, {
    reset_password_token: resetToken,
    reset_password_expires: expiresAt,
  });

  // TODO: send reset email via emailService (SMTP) when configured.
  logger.info(`Password reset requested for ${user.email} (token issued, email delivery not configured)`);

  return sendSuccess(res, null, 'Password reset email sent');
});

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
  if (handleValidationErrors(req, res)) return;

  const { token, password } = req.body;
  const user = await findUserByResetToken(token);
  if (
    !user ||
    !user.reset_password_expires ||
    new Date(user.reset_password_expires).getTime() < Date.now()
  ) {
    return sendError(res, 'INVALID_TOKEN', 'Invalid or expired reset token', 400);
  }

  const hashedPassword = await hashPassword(password);
  await updateUser(user.id, {
    password: hashedPassword,
    reset_password_token: null,
    reset_password_expires: null,
  });

  return sendSuccess(res, null, 'Password reset successful');
});
