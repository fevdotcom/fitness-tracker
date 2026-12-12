import { NextFunction, Response } from 'express';

export const asyncHandler = (fn: any) => {
  return (req: any, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
