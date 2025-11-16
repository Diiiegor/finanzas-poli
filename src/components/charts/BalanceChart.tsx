import React from 'react';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon } from '@ionic/react';
import { cashOutline } from 'ionicons/icons';
import { Line } from 'react-chartjs-2';
import { ChartOptions } from 'chart.js';

interface BalanceChartProps {
  data: number[];
  labels: string[];
}

const BalanceChart: React.FC<BalanceChartProps> = ({ data, labels }) => {
  const currentBalance = data[data.length - 1];
  const isPositive = currentBalance >= 0;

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
        label: 'Balance',
        data,
        borderColor: isPositive ? '#3880ff' : '#ff6b6b',
        backgroundColor: isPositive
          ? 'rgba(56, 128, 255, 0.1)'
          : 'rgba(255, 107, 107, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: isPositive ? '#3880ff' : '#ff6b6b',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
      },
    ],
  };

  return (
    <IonCard className={`chart-card balance-card ${isPositive ? 'positive' : 'negative'}`}>
      <IonCardHeader>
        <IonCardTitle>
          <IonIcon icon={cashOutline} className="chart-icon balance-icon" />
          Balance
        </IonCardTitle>
      </IonCardHeader>
      <IonCardContent>
        <div className={`chart-value ${isPositive ? 'positive-value' : 'negative-value'}`}>
          ${currentBalance.toLocaleString('es-CO')}
        </div>
        <div className="chart-container">
          <Line data={chartData} options={chartOptions} />
        </div>
      </IonCardContent>
    </IonCard>
  );
};

export default BalanceChart;

