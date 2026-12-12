export function calculateBMR({ weightKg, heightCm, ageY, gender }: { weightKg: number; heightCm: number; ageY: number; gender: string }): number {
  const male = 10 * weightKg + 6.25 * heightCm - 5 * ageY + 5;
  const female = 10 * weightKg + 6.25 * heightCm - 5 * ageY - 161;
  switch (gender) {
    case 'male': return male;
    case 'female': return female;
    default: return (male + female) / 2;
  }
}

export function calculateTDEE(bmr: number, activityLevel: string): number {
  const multipliers: Record<string, number> = {
    sedentary: 1.2,
    lightly_active: 1.375,
    moderately_active: 1.55,
    very_active: 1.725,
    extra_active: 1.9,
  };
  return bmr * (multipliers[activityLevel] || 1.2);
}

export function calculateCalorieTarget(tdee: number, goal: string, bmr: number): number {
  switch (goal) {
    case 'fat_loss':
      return Math.max(tdee - 500, bmr + 200);
    case 'muscle_gain':
      return Math.min(tdee + 300, tdee + 500);
    case 'endurance':
      return tdee + 300;
    default:
      return tdee;
  }
}

export function calculateMacros(calorieTarget: number, weightKg: number, goal: string): { protein: number; carbs: number; fats: number } {
  const proteinGPerKg = goal === 'muscle_gain' ? 2.2 : 1.6;
  const proteinGrams = Math.round(proteinGPerKg * weightKg);
  const fatGrams = Math.round(1.0 * weightKg);
  const proteinCalories = proteinGrams * 4;
  const fatCalories = fatGrams * 9;
  const carbCalories = calorieTarget - proteinCalories - fatCalories;
  const carbGrams = Math.max(0, Math.round(carbCalories / 4));

  return { protein: proteinGrams, carbs: carbGrams, fats: fatGrams };
}
