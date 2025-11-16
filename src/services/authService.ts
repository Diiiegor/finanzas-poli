import { Preferences } from '@capacitor/preferences';

const USER_KEY = 'stored_user';
const LOGGED_IN_KEY = 'is_logged_in';

export interface User {
  username: string;
  password: string;
}

export const createOrValidateUser = async (username: string, password: string): Promise<boolean> => {
  try {
    const { value } = await Preferences.get({ key: USER_KEY });
    
    if (value) {
      const existingUser: User = JSON.parse(value);
      if (existingUser.username === username && existingUser.password === password) {
        await Preferences.set({ key: LOGGED_IN_KEY, value: 'true' });
        return true;
      }
      return false;
    } else {
      const newUser: User = { username, password };
      await Preferences.set({ key: USER_KEY, value: JSON.stringify(newUser) });
      await Preferences.set({ key: LOGGED_IN_KEY, value: 'true' });
      return true;
    }
  } catch (error) {
    console.error('Error in createOrValidateUser:', error);
    return false;
  }
};

export const isLoggedIn = async (): Promise<boolean> => {
  try {
    const { value } = await Preferences.get({ key: LOGGED_IN_KEY });
    return value === 'true';
  } catch (error) {
    console.error('Error checking login status:', error);
    return false;
  }
};

export const logout = async (): Promise<void> => {
  try {
    await Preferences.remove({ key: LOGGED_IN_KEY });
  } catch (error) {
    console.error('Error logging out:', error);
  }
};

export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const { value } = await Preferences.get({ key: USER_KEY });
    if (value) {
      return JSON.parse(value);
    }
    return null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

