import React, { useState, useMemo, useEffect } from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonIcon,
  IonSelect,
  IonSelectOption,
  IonSegment,
  IonSegmentButton,
  IonDatetime,
  IonButton,
  IonPopover,
  IonList,
  IonFab,
  IonFabButton,
} from '@ionic/react';
import {
  arrowUpCircleOutline,
  arrowDownCircleOutline,
  calendarOutline,
  filterOutline,
  cashOutline,
  addOutline,
} from 'ionicons/icons';
import NewMovementModal, { NewMovementData } from '../../components/movements/NewMovementModal';
import { getMovements, saveMovements, Movement } from '../../services/movementService';
import { getCategories, initializeDefaultCategories } from '../../services/categoryService';
import { IonSpinner } from '@ionic/react';
import './Movements.css';

const Movements: React.FC = () => {
  const [movements, setMovements] = useState<Movement[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showNewMovementModal, setShowNewMovementModal] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        await initializeDefaultCategories();
        
        const [storedMovements, storedCategories] = await Promise.all([
          getMovements(),
          getCategories(),
        ]);
        setMovements(storedMovements);
        const categoryNames = storedCategories.map((cat) => cat.name).sort();
        setCategories(categoryNames);
      } catch (error) {
        console.error('Error loading data:', error);
        setMovements([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const filteredMovements = useMemo(() => {
    return movements.filter((movement) => {
      if (selectedType !== 'all' && movement.type !== selectedType) {
        return false;
      }

      if (selectedCategory !== 'all' && movement.category !== selectedCategory) {
        return false;
      }

      if (selectedDate && movement.date !== selectedDate) {
        return false;
      }

      return true;
    });
  }, [movements, selectedType, selectedCategory, selectedDate]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-CO', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const clearFilters = () => {
    setSelectedType('all');
    setSelectedCategory('all');
    setSelectedDate('');
  };

  const hasActiveFilters = selectedType !== 'all' || selectedCategory !== 'all' || selectedDate !== '';

  const handleSaveNewMovement = async (data: NewMovementData) => {
    const newMovement: Movement = {
      id: Date.now().toString(),
      type: data.type,
      category: data.category,
      date: data.date,
      amount: data.amount || 0,
      description: data.description,
    };

    const updatedMovements = [newMovement, ...movements];
    const saved = await saveMovements(updatedMovements);
    
    if (saved) {
      setMovements(updatedMovements);
    } else {
      console.error('Error al guardar el movimiento');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Movimientos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {loading ? (
          <div className="loading-container">
            <IonSpinner />
          </div>
        ) : (
          <div className="movements-container">
          <IonCard className="filters-card">
            <IonCardHeader>
              <IonCardTitle>
                <IonIcon icon={filterOutline} className="filter-icon" />
                Filtros
              </IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
             <IonList>
               <IonItem className="filter-item">
                <IonSegment
                  value={selectedType}
                  onIonChange={(e) => setSelectedType(e.detail.value as string)}
                >
                  <IonSegmentButton value="all">
                    <IonLabel>Todos</IonLabel>
                  </IonSegmentButton>
                  <IonSegmentButton value="income">
                    <IonLabel>Ingresos</IonLabel>
                  </IonSegmentButton>
                  <IonSegmentButton value="expense">
                    <IonLabel>Gastos</IonLabel>
                  </IonSegmentButton>
                </IonSegment>
              </IonItem>

              <IonItem className="filter-item category-filter-item">
                <IonSelect
                  className="category-select"
                  value={selectedCategory}
                  placeholder="Todas las categorías"
                  onIonChange={(e) => setSelectedCategory(e.detail.value)}
                  interface="popover"
                >
                  <IonSelectOption value="all">Todas las categorías</IonSelectOption>
                  {categories.map((category) => (
                    <IonSelectOption key={category} value={category}>
                      {category}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </IonItem>

              <IonItem className="filter-item date-filter-item">
                <IonButton
                  className="date-picker-button"
                  fill="outline"
                  expand="full"
                  size="default"
                  onClick={() => setShowDatePicker(true)}
                >
                  <IonIcon icon={calendarOutline} slot="start" />
                  {selectedDate ? formatDate(selectedDate) : 'Seleccionar fecha'}
                </IonButton>
                <IonPopover
                  isOpen={showDatePicker}
                  onDidDismiss={() => setShowDatePicker(false)}
                  className="date-picker-popover"
                  alignment="center"
                >
                  <IonDatetime
                    className="date-picker-datetime"
                    presentation="date"
                    value={selectedDate}
                    size="cover"
                    onIonChange={(e) => {
                      const date = e.detail.value as string;
                      if (date) {
                        const formattedDate = date.split('T')[0];
                        setSelectedDate(formattedDate);
                      }
                      setShowDatePicker(false);
                    }}
                  />
                </IonPopover>
              </IonItem>
             </IonList>

              {hasActiveFilters && (
                <IonButton
                  fill="clear"
                  expand="block"
                  onClick={clearFilters}
                  className="clear-filters-button"
                >
                  Limpiar filtros
                </IonButton>
              )}
            </IonCardContent>
          </IonCard>

          <div className="movements-list">
            {filteredMovements.length === 0 ? (
              <IonCard>
                <IonCardContent>
                  <div className="empty-state">
                    <IonIcon icon={cashOutline} size="large" />
                    <p>No se encontraron movimientos</p>
                  </div>
                </IonCardContent>
              </IonCard>
            ) : (
              filteredMovements.map((movement) => (
                <IonCard
                  key={movement.id}
                  className={`movement-card ${movement.type}`}
                >
                  <IonCardContent>
                    <div className="movement-header">
                      <div className="movement-info">
                        <div className="movement-type-icon">
                          <IonIcon
                            icon={
                              movement.type === 'income'
                                ? arrowUpCircleOutline
                                : arrowDownCircleOutline
                            }
                            color={movement.type === 'income' ? 'success' : 'danger'}
                          />
                        </div>
                        <div className="movement-details">
                          <h3>{movement.category}</h3>
                          <p className="movement-date">
                            {formatDate(movement.date)}
                          </p>
                          {movement.description && (
                            <p className="movement-description">
                              {movement.description}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="movement-amount">
                        <span
                          className={`amount ${
                            movement.type === 'income' ? 'income' : 'expense'
                          }`}
                        >
                          {movement.type === 'income' ? '+' : '-'}$
                          {movement.amount.toLocaleString('es-CO')}
                        </span>
                      </div>
                    </div>
                  </IonCardContent>
                </IonCard>
              ))
            )}
          </div>
          </div>
        )}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => setShowNewMovementModal(true)}>
            <IonIcon icon={addOutline} />
          </IonFabButton>
        </IonFab>

        <NewMovementModal
          isOpen={showNewMovementModal}
          onClose={() => setShowNewMovementModal(false)}
          onSave={handleSaveNewMovement}
          categories={categories}
        />
      </IonContent>
    </IonPage>
  );
};

export default Movements;

