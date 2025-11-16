import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonSpinner,
} from '@ionic/react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import IncomesChart from '../../components/charts/IncomesChart';
import ExpensesChart from '../../components/charts/ExpensesChart';
import BalanceChart from '../../components/charts/BalanceChart';
import { getMovements, Movement } from '../../services/movementService';
import './Home.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Home: React.FC = () => {
  const [movements, setMovements] = useState<Movement[]>([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const loadMovements = async () => {
      try {
        setLoading(true);
        const storedMovements = await getMovements();
        setMovements(storedMovements);
      } catch (error) {
        console.error('Error loading movements:', error);
        setMovements([]);
      } finally {
        setLoading(false);
      }
    };

    loadMovements();
  }, [location.pathname]);

  const chartData = useMemo(() => {
    const today = new Date();
    const dayLabels = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    
    const dates: Date[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      dates.push(date);
    }

    const labels = dates.map(date => dayLabels[date.getDay()]);

    const incomesData = new Array(7).fill(0);
    const expensesData = new Array(7).fill(0);

    movements.forEach(movement => {
      const movementDate = new Date(movement.date);
      movementDate.setHours(0, 0, 0, 0);
      
      const dayIndex = dates.findIndex(date => {
        return date.getTime() === movementDate.getTime();
      });

      if (dayIndex !== -1) {
        if (movement.type === 'income') {
          incomesData[dayIndex] += movement.amount;
        } else {
          expensesData[dayIndex] += movement.amount;
        }
      }
    });

    const balanceData: number[] = [];
    incomesData.forEach((income, index) => {
      const previousBalance = index > 0 ? balanceData[index - 1] : 0;
      balanceData.push(previousBalance + (income - expensesData[index]));
    });

    return {
      labels,
      incomesData,
      expensesData,
      balanceData,
    };
  }, [movements]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Inicio</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {loading ? (
          <div className="loading-container">
            <IonSpinner />
          </div>
        ) : (
          <div className="home-container">
            <h1>Resumen Financiero</h1>
            
            <div className="charts-grid">
              <div className="charts-row">
                <IncomesChart data={chartData.incomesData} labels={chartData.labels} />
                <ExpensesChart data={chartData.expensesData} labels={chartData.labels} />
              </div>
              
              <BalanceChart data={chartData.balanceData} labels={chartData.labels} />
            </div>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Home;

