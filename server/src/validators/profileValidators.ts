import { body } from 'express-validator';

export const profileValidators = [
  body('age')
    .optional()
    .isInt({ min: 13, max: 100 })
    .withMessage('Age must be between 13 and 100'),
  body('gender')
    .optional()
    .isIn(['male', 'female', 'other', 'prefer_not_to_say'])
    .withMessage('Invalid gender value'),
  body('height')
    .optional()
    .isFloat({ min: 90, max: 250 })
    .withMessage('Height must be between 90 and 250 cm'),
  body('weight')
    .optional()
    .isFloat({ min: 30, max: 300 })
    .withMessage('Weight must be between 30 and 300 kg'),
  body('activityLevel')
    .optional()
    .isIn(['sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extra_active'])
    .withMessage('Invalid activity level'),
  body('primaryGoal')
    .optional()
    .isIn(['fat_loss', 'muscle_gain', 'maintenance', 'endurance'])
    .withMessage('Invalid primary goal'),
  body('targetWeight').optional().isFloat({ min: 30, max: 300 }),
  body('targetDate').optional().isISO8601(),
  body('dietaryPreference')
    .optional()
    .isIn(['vegetarian', 'non_vegetarian', 'both']),
  body('dailyStepGoal')
    .optional()
    .isInt({ min: 1000, max: 50000 }),
];
