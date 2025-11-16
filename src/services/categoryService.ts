import { Preferences } from '@capacitor/preferences';

const CATEGORIES_KEY = 'categories';

export interface Category {
  id: string;
  name: string;
  type: 'income' | 'expense' | 'both';
  createdAt: string;
}

export const getCategories = async (): Promise<Category[]> => {
  try {
    const { value } = await Preferences.get({ key: CATEGORIES_KEY });
    if (value) {
      return JSON.parse(value);
    }
    return [];
  } catch (error) {
    console.error('Error getting categories:', error);
    return [];
  }
};

export const saveCategory = async (category: Category): Promise<boolean> => {
  try {
    const categories = await getCategories();
    const exists = categories.some((c) => c.name.toLowerCase() === category.name.toLowerCase());
    if (exists) {
      return false;
    }
    const updatedCategories = [...categories, category];
    await Preferences.set({
      key: CATEGORIES_KEY,
      value: JSON.stringify(updatedCategories),
    });
    return true;
  } catch (error) {
    console.error('Error saving category:', error);
    return false;
  }
};

export const saveCategories = async (categories: Category[]): Promise<boolean> => {
  try {
    await Preferences.set({
      key: CATEGORIES_KEY,
      value: JSON.stringify(categories),
    });
    return true;
  } catch (error) {
    console.error('Error saving categories:', error);
    return false;
  }
};

export const deleteCategory = async (id: string): Promise<boolean> => {
  try {
    const categories = await getCategories();
    const filteredCategories = categories.filter((c) => c.id !== id);
    await saveCategories(filteredCategories);
    return true;
  } catch (error) {
    console.error('Error deleting category:', error);
    return false;
  }
};

export const updateCategory = async (updatedCategory: Category): Promise<boolean> => {
  try {
    const categories = await getCategories();
    const index = categories.findIndex((c) => c.id === updatedCategory.id);
    if (index !== -1) {
      categories[index] = updatedCategory;
      await saveCategories(categories);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error updating category:', error);
    return false;
  }
};

export const initializeDefaultCategories = async (): Promise<void> => {
  try {
    const storedCategories = await getCategories();
    
    const defaultCategories = [
      { name: 'Ingresos varios', type: 'income' as const },
      { name: 'Gastos varios', type: 'expense' as const },
    ];

    const categoriesToAdd: Category[] = [];
    
    for (const defaultCat of defaultCategories) {
      const exists = storedCategories.some(
        (cat) => cat.name.toLowerCase() === defaultCat.name.toLowerCase()
      );
      
      if (!exists) {
        const newCategory: Category = {
          id: `default-${defaultCat.type}-${Date.now()}`,
          name: defaultCat.name,
          type: defaultCat.type,
          createdAt: new Date().toISOString(),
        };
        categoriesToAdd.push(newCategory);
      }
    }

    if (categoriesToAdd.length > 0) {
      for (const cat of categoriesToAdd) {
        await saveCategory(cat);
      }
    }
  } catch (error) {
    console.error('Error initializing default categories:', error);
  }
};

