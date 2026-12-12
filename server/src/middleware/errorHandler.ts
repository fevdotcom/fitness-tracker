import { ErrorRequestHandler, NextFunction, Request, Response } from 'express';
import { sendError } from '../utils/apiResponse';
import { logger } from '../utils/logger';

export const errorHandler: ErrorRequestHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.error('Unhandled error:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  if (err.name === 'ValidationError') {
    return sendError(res, 'VALIDATION_ERROR', err.message, 400);
  }

  if (err.code === '23505') {
    // PostgreSQL unique_violation (e.g. duplicate email via Supabase)
    return sendError(res, 'DUPLICATE_ERROR', 'Resource already exists', 409);
  }

  if (err.code === '23512' || err.code === '23514') {
    // PostgreSQL check_violation / exclusion_violation — treat as bad input
    return sendError(res, 'VALIDATION_ERROR', 'Invalid value', 400);
  }

  if (err.code === '22P02') {
    // PostgreSQL invalid_text_representation (e.g. malformed UUID)
    return sendError(res, 'INVALID_ID', 'Invalid resource ID', 400);
  }

  if (err.name === 'JsonWebTokenError') {
    return sendError(res, 'INVALID_TOKEN', 'Invalid or expired token', 401);
  }

  if (err.name === 'TokenExpiredError') {
    return sendError(res, 'TOKEN_EXPIRED', 'Token has expired', 401);
  }

  return sendError(
    res,
    'INTERNAL_ERROR',
    process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
    500
  );
};
