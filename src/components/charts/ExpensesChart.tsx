import React from 'react';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon } from '@ionic/react';
import { arrowDownCircleOutline } from 'ionicons/icons';
import { Line } from 'react-chartjs-2';
import { ChartOptions } from 'chart.js';

interface ExpensesChartProps {
  data: number[];
  labels: string[];
}

const ExpensesChart: React.FC<ExpensesChartProps> = ({ data, labels }) => {
  const total = data.reduce((sum, val) => sum + val, 0);

  const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: {
          size: 14,
          weight: 'bold',
        },
        bodyFont: {
          size: 13,
        },
        callbacks: {
          label: (context) => {
            if (context.parsed.y === null) return '';
            return `$${context.parsed.y.toLocaleString('es-CO')}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
          },
          color: 'var(--ion-color-medium)',
        },
      },
      y: {
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          font: {
            size: 11,
          },
          color: 'var(--ion-color-medium)',
          callback: (value) => {
            const numValue = typeof value === 'string' ? parseFloat(value) : value;
            if (numValue >= 1000) {
              return `$${(numValue / 1000).toFixed(0)}k`;
            }
            return `$${numValue}`;
          },
        },
      },
    },
  };

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Gastos',
        data,
        borderColor: '#eb445a',
        backgroundColor: 'rgba(235, 68, 90, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: '#eb445a',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
      },
    ],
  };

  return (
    <IonCard className="chart-card expense-card">
      <IonCardHeader>
        <IonCardTitle>
          <IonIcon icon={arrowDownCircleOutline} className="chart-icon expense-icon" />
          Gastos Totales
        </IonCardTitle>
      </IonCardHeader>
      <IonCardContent>
        <div className="chart-value expense-value">
          ${total.toLocaleString('es-CO')}
        </div>
        <div className="chart-container">
          <Line data={chartData} options={chartOptions} />
        </div>
      </IonCardContent>
    </IonCard>
  );
};

export default ExpensesChart;

