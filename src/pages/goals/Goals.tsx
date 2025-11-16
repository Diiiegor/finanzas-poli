import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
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
  IonProgressBar,
} from '@ionic/react';
import {
  addOutline,
  flagOutline,
  arrowUpCircleOutline,
  arrowDownCircleOutline,
  trashOutline,
  trophyOutline,
} from 'ionicons/icons';
import { getGoals, saveGoal, deleteGoal, Goal } from '../../services/goalService';
import { getMovements } from '../../services/movementService';
import NewGoalModal, { NewGoalData } from '../../components/goals/NewGoalModal';
import './Goals.css';

const Goals: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNewGoalModal, setShowNewGoalModal] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const loadGoals = async () => {
      try {
        setLoading(true);
        const [storedGoals, movements] = await Promise.all([
          getGoals(),
          getMovements(),
        ]);

        const goalsWithProgress = storedGoals.map((goal) => {
          const startDate = new Date(goal.startDate);
          startDate.setHours(0, 0, 0, 0);

          const relevantMovements = movements.filter((movement) => {
            const movementDate = new Date(movement.date);
            movementDate.setHours(0, 0, 0, 0);

            const matchesType = movement.type === goal.type;
            const afterStartDate = movementDate >= startDate;

            let beforeEndDate = true;
            if (goal.endDate) {
              const endDate = new Date(goal.endDate);
              endDate.setHours(23, 59, 59, 999);
              beforeEndDate = movementDate <= endDate;
            }

            return matchesType && afterStartDate && beforeEndDate;
          });

          const currentAmount = relevantMovements.reduce(
            (sum, movement) => sum + movement.amount,
            0
          );

          return {
            ...goal,
            currentAmount: Math.min(currentAmount, goal.targetAmount),
          };
        });

        setGoals(goalsWithProgress);
      } catch (error) {
        console.error('Error loading goals:', error);
        setGoals([]);
      } finally {
        setLoading(false);
      }
    };

    loadGoals();
  }, [location.pathname]);

  const handleSaveNewGoal = async (data: NewGoalData): Promise<boolean> => {
    const newGoal: Goal = {
      id: Date.now().toString(),
      name: data.name,
      description: data.description,
      targetAmount: data.targetAmount,
      currentAmount: 0,
      type: data.type,
      startDate: data.startDate,
      endDate: data.endDate,
      createdAt: new Date().toISOString(),
    };

    const saved = await saveGoal(newGoal);

    if (saved) {
      const storedGoals = await getGoals();
      const movements = await getMovements();

      const goalsWithProgress = storedGoals.map((goal) => {
        const startDate = new Date(goal.startDate);
        startDate.setHours(0, 0, 0, 0);

        const relevantMovements = movements.filter((movement) => {
          const movementDate = new Date(movement.date);
          movementDate.setHours(0, 0, 0, 0);
          const matchesType = movement.type === goal.type;
          const afterStartDate = movementDate >= startDate;

          let beforeEndDate = true;
          if (goal.endDate) {
            const endDate = new Date(goal.endDate);
            endDate.setHours(23, 59, 59, 999);
            beforeEndDate = movementDate <= endDate;
          }

          return matchesType && afterStartDate && beforeEndDate;
        });

        const currentAmount = relevantMovements.reduce(
          (sum, movement) => sum + movement.amount,
          0
        );

        return {
          ...goal,
          currentAmount: Math.min(currentAmount, goal.targetAmount),
        };
      });

      setGoals(goalsWithProgress);
      return true;
    }
    return false;
  };

  const handleDeleteGoal = async (id: string) => {
    const deleted = await deleteGoal(id);
    if (deleted) {
      setGoals(goals.filter((g) => g.id !== id));
    }
  };

  const getProgress = (currentAmount: number, targetAmount: number): number => {
    if (targetAmount === 0) return 0;
    return Math.min((currentAmount / targetAmount) * 100, 100);
  };

  const getRemainingAmount = (currentAmount: number, targetAmount: number): number => {
    return Math.max(targetAmount - currentAmount, 0);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-CO', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const isGoalCompleted = (currentAmount: number, targetAmount: number): boolean => {
    return currentAmount >= targetAmount;
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Metas</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {loading ? (
          <div className="loading-container">
            <IonSpinner />
          </div>
        ) : (
          <div className="goals-container">
            {goals.length === 0 ? (
              <IonCard>
                <IonCardContent>
                  <div className="empty-state">
                      <IonIcon icon={flagOutline} size="large" />
                    <p>No hay metas creadas</p>
                    <p className="empty-state-hint">Crea tu primera meta usando el botón +</p>
                  </div>
                </IonCardContent>
              </IonCard>
            ) : (
              <div className="goals-list">
                {goals.map((goal) => {
                  const progress = getProgress(goal.currentAmount, goal.targetAmount);
                  const remaining = getRemainingAmount(goal.currentAmount, goal.targetAmount);
                  const completed = isGoalCompleted(goal.currentAmount, goal.targetAmount);

                  return (
                    <IonCard key={goal.id} className={`goal-card ${completed ? 'completed' : ''}`}>
                      <IonCardContent>
                        <div className="goal-header">
                          <div className="goal-info">
                            <div className="goal-icon">
                              <IonIcon
                                icon={completed ? trophyOutline : goal.type === 'income' ? arrowUpCircleOutline : arrowDownCircleOutline}
                                color={completed ? 'success' : goal.type === 'income' ? 'success' : 'primary'}
                                size="large"
                              />
                            </div>
                            <div className="goal-details">
                              <h3>{goal.name}</h3>
                              {goal.description && (
                                <p className="goal-description">{goal.description}</p>
                              )}
                              <p className="goal-date">
                                Inicio: {formatDate(goal.startDate)}
                                {goal.endDate && ` • Límite: ${formatDate(goal.endDate)}`}
                              </p>
                            </div>
                          </div>
                          <IonButton
                            fill="clear"
                            color="danger"
                            onClick={() => handleDeleteGoal(goal.id)}
                            className="delete-button"
                          >
                            <IonIcon icon={trashOutline} slot="icon-only" />
                          </IonButton>
                        </div>

                        <div className="goal-progress">
                          <div className="progress-header">
                            <span className="progress-label">
                              {completed ? (
                                <span className="completed-text">¡Meta alcanzada!</span>
                              ) : (
                                <>
                                  ${goal.currentAmount.toLocaleString('es-CO')} / ${goal.targetAmount.toLocaleString('es-CO')}
                                </>
                              )}
                            </span>
                            <span className="progress-percentage">
                              {progress.toFixed(0)}%
                            </span>
                          </div>

                          <IonProgressBar
                            value={progress / 100}
                            color={completed ? 'success' : goal.type === 'income' ? 'success' : 'primary'}
                            className="progress-bar"
                          />

                          {!completed && (
                            <p className="remaining-amount">
                              Faltan ${remaining.toLocaleString('es-CO')} para alcanzar la meta
                            </p>
                          )}
                        </div>
                      </IonCardContent>
                    </IonCard>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => setShowNewGoalModal(true)}>
            <IonIcon icon={addOutline} />
          </IonFabButton>
        </IonFab>

        <NewGoalModal
          isOpen={showNewGoalModal}
          onClose={() => setShowNewGoalModal(false)}
          onSave={handleSaveNewGoal}
        />
      </IonContent>
    </IonPage>
  );
};

export default Goals;

