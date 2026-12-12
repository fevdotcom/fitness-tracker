import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { findUserById, updateUser, toPublicUser, profileUpdatesToRow } from '../models';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import {
  calculateBMR,
  calculateTDEE,
  calculateCalorieTarget,
  calculateMacros,
} from '../services/dietEngine';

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

export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user?.id;
  const user = await findUserById(userId);
  if (!user) {
    return sendError(res, 'NOT_FOUND', 'User not found', 404);
  }
  return sendSuccess(res, { user: toPublicUser(user) });
});

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  if (handleValidationErrors(req, res)) return;

  const userId = (req as any).user?.id;
  const updates = profileUpdatesToRow(req.body);

  const user = await updateUser(userId, updates);
  if (!user) {
    return sendError(res, 'NOT_FOUND', 'User not found', 404);
  }

  return sendSuccess(res, { user: toPublicUser(user) }, 'Profile updated successfully');
});

export const getDietTargets = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user?.id;
  const user = await findUserById(userId);
  if (!user) {
    return sendError(res, 'NOT_FOUND', 'User not found', 404);
  }

  if (
    !user.weight ||
    !user.height ||
    !user.age ||
    !user.gender ||
    !user.activity_level ||
    !user.primary_goal
  ) {
    return sendError(res, 'INCOMPLETE_PROFILE', 'Please complete your profile first', 400);
  }

  const bmr = calculateBMR({
    weightKg: user.weight,
    heightCm: user.height,
    ageY: user.age,
    gender: user.gender,
  });

  const tdee = calculateTDEE(bmr, user.activity_level);
  const calorieTarget = calculateCalorieTarget(tdee, user.primary_goal, bmr);
  const macros = calculateMacros(calorieTarget, user.weight, user.primary_goal);

  return sendSuccess(res, {
    bmr,
    tdee,
    calorieTarget,
    protein: macros.protein,
    carbs: macros.carbs,
    fats: macros.fats,
  });
});
