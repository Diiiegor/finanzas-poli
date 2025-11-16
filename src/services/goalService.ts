import { Preferences } from '@capacitor/preferences';

const GOALS_KEY = 'goals';

export interface Goal {
  id: string;
  name: string;
  description?: string;
  targetAmount: number;
  currentAmount: number;
  type: 'income' | 'expense';
  startDate: string;
  endDate?: string;
  createdAt: string;
}

export const getGoals = async (): Promise<Goal[]> => {
  try {
    const { value } = await Preferences.get({ key: GOALS_KEY });
    if (value) {
      return JSON.parse(value);
    }
    return [];
  } catch (error) {
    console.error('Error getting goals:', error);
    return [];
  }
};

export const saveGoal = async (goal: Goal): Promise<boolean> => {
  try {
    const goals = await getGoals();
    const updatedGoals = [...goals, goal];
    await Preferences.set({
      key: GOALS_KEY,
      value: JSON.stringify(updatedGoals),
    });
    return true;
  } catch (error) {
    console.error('Error saving goal:', error);
    return false;
  }
};

export const saveGoals = async (goals: Goal[]): Promise<boolean> => {
  try {
    await Preferences.set({
      key: GOALS_KEY,
      value: JSON.stringify(goals),
    });
    return true;
  } catch (error) {
    console.error('Error saving goals:', error);
    return false;
  }
};

export const deleteGoal = async (id: string): Promise<boolean> => {
  try {
    const goals = await getGoals();
    const filteredGoals = goals.filter((g) => g.id !== id);
    await saveGoals(filteredGoals);
    return true;
  } catch (error) {
    console.error('Error deleting goal:', error);
    return false;
  }
};

export const updateGoal = async (updatedGoal: Goal): Promise<boolean> => {
  try {
    const goals = await getGoals();
    const index = goals.findIndex((g) => g.id === updatedGoal.id);
    if (index !== -1) {
      goals[index] = updatedGoal;
      await saveGoals(goals);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error updating goal:', error);
    return false;
  }
};

export const updateGoalCurrentAmount = async (id: string, currentAmount: number): Promise<boolean> => {
  try {
    const goals = await getGoals();
    const index = goals.findIndex((g) => g.id === id);
    if (index !== -1) {
      goals[index].currentAmount = currentAmount;
      await saveGoals(goals);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error updating goal current amount:', error);
    return false;
  }
};

