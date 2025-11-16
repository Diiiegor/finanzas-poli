import React, { useState, useEffect } from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonCard,
  IonCardContent,
  IonIcon,
  IonFab,
  IonFabButton,
  IonSpinner,
  IonButton,
} from '@ionic/react';
import {
  addOutline,
  folderOutline,
  arrowUpCircleOutline,
  arrowDownCircleOutline,
  cashOutline,
  trashOutline,
} from 'ionicons/icons';
import { getCategories, saveCategory, deleteCategory, initializeDefaultCategories, Category } from '../../services/categoryService';
import NewCategoryModal, { NewCategoryData } from '../../components/categories/NewCategoryModal';
import './Categories.css';

const Categories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNewCategoryModal, setShowNewCategoryModal] = useState(false);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        await initializeDefaultCategories();
        
        const storedCategories = await getCategories();
        setCategories(storedCategories);
      } catch (error) {
        console.error('Error loading categories:', error);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  const handleSaveNewCategory = async (data: NewCategoryData): Promise<boolean> => {
    const newCategory: Category = {
      id: Date.now().toString(),
      name: data.name,
      type: data.type,
      createdAt: new Date().toISOString(),
    };

    const saved = await saveCategory(newCategory);
    
    if (saved) {
      setCategories([...categories, newCategory]);
      return true;
    }
    return false;
  };

  const handleDeleteCategory = async (id: string) => {
    const deleted = await deleteCategory(id);
    if (deleted) {
      setCategories(categories.filter((c) => c.id !== id));
    }
  };

  const getTypeIcon = (type: 'income' | 'expense' | 'both') => {
    switch (type) {
      case 'income':
        return arrowUpCircleOutline;
      case 'expense':
        return arrowDownCircleOutline;
      default:
        return cashOutline;
    }
  };

  const getTypeColor = (type: 'income' | 'expense' | 'both') => {
    switch (type) {
      case 'income':
        return 'success';
      case 'expense':
        return 'danger';
      default:
        return 'primary';
    }
  };

  const getTypeLabel = (type: 'income' | 'expense' | 'both') => {
    switch (type) {
      case 'income':
        return 'Ingresos';
      case 'expense':
        return 'Gastos';
      default:
        return 'Ambos';
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Categorías</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {loading ? (
          <div className="loading-container">
            <IonSpinner />
          </div>
        ) : (
          <div className="categories-container">
            {categories.length === 0 ? (
              <IonCard>
                <IonCardContent>
                  <div className="empty-state">
                    <IonIcon icon={folderOutline} size="large" />
                    <p>No hay categorías creadas</p>
                    <p className="empty-state-hint">Crea tu primera categoría usando el botón +</p>
                  </div>
                </IonCardContent>
              </IonCard>
            ) : (
              <div className="categories-list">
                {categories.map((category) => (
                  <IonCard key={category.id} className="category-card">
                    <IonCardContent>
                      <div className="category-header">
                        <div className="category-info">
                          <div className="category-icon">
                            <IonIcon
                              icon={getTypeIcon(category.type)}
                              color={getTypeColor(category.type)}
                              size="large"
                            />
                          </div>
                          <div className="category-details">
                            <h3>{category.name}</h3>
                            <p className="category-type">
                              Tipo: {getTypeLabel(category.type)}
                            </p>
                          </div>
                        </div>
                        <IonButton
                          fill="clear"
                          color="danger"
                          onClick={() => handleDeleteCategory(category.id)}
                          className="delete-button"
                        >
                          <IonIcon icon={trashOutline} slot="icon-only" />
                        </IonButton>
                      </div>
                    </IonCardContent>
                  </IonCard>
                ))}
              </div>
            )}
          </div>
        )}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => setShowNewCategoryModal(true)}>
            <IonIcon icon={addOutline} />
          </IonFabButton>
        </IonFab>

        <NewCategoryModal
          isOpen={showNewCategoryModal}
          onClose={() => setShowNewCategoryModal(false)}
          onSave={handleSaveNewCategory}
        />
      </IonContent>
    </IonPage>
  );
};

export default Categories;

