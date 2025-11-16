import { Preferences } from '@capacitor/preferences';

const MOVEMENTS_KEY = 'movements';

export interface Movement {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;
  description?: string;
}

export const getMovements = async (): Promise<Movement[]> => {
  try {
    const { value } = await Preferences.get({ key: MOVEMENTS_KEY });
    if (value) {
      return JSON.parse(value);
    }
    return [];
  } catch (error) {
    console.error('Error getting movements:', error);
    return [];
  }
};

export const saveMovement = async (movement: Movement): Promise<boolean> => {
  try {
    const movements = await getMovements();
    const updatedMovements = [movement, ...movements];
    await Preferences.set({
      key: MOVEMENTS_KEY,
      value: JSON.stringify(updatedMovements),
    });
    return true;
  } catch (error) {
    console.error('Error saving movement:', error);
    return false;
  }
};

export const saveMovements = async (movements: Movement[]): Promise<boolean> => {
  try {
    await Preferences.set({
      key: MOVEMENTS_KEY,
      value: JSON.stringify(movements),
    });
    return true;
  } catch (error) {
    console.error('Error saving movements:', error);
    return false;
  }
};

export const deleteMovement = async (id: string): Promise<boolean> => {
  try {
    const movements = await getMovements();
    const filteredMovements = movements.filter((m) => m.id !== id);
    await saveMovements(filteredMovements);
    return true;
  } catch (error) {
    console.error('Error deleting movement:', error);
    return false;
  }
};

export const updateMovement = async (updatedMovement: Movement): Promise<boolean> => {
  try {
    const movements = await getMovements();
    const index = movements.findIndex((m) => m.id === updatedMovement.id);
    if (index !== -1) {
      movements[index] = updatedMovement;
      await saveMovements(movements);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error updating movement:', error);
    return false;
  }
};

