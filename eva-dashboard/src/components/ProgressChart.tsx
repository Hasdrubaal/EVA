'use client';

import { Line } from 'react-chartjs-2';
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

interface ProgressChartProps {
  title: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  data: { timestamp: number; value: number }[];
  color?: string;
  formatValue?: (value: number) => string;
}

export function ProgressChart({
  title,
  value,
  change,
  trend,
  data,
  color = '#f97316',
  formatValue = (val) => val.toLocaleString()
}: ProgressChartProps) {
  const chartData = {
    labels: data.map((_, index) => {
      const date = new Date(data[index].timestamp);
      return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    }),
    datasets: [
      {
        label: title,
        data: data.map(d => d.value),
        borderColor: color,
        backgroundColor: `${color}20`,
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 4,
        pointHoverBackgroundColor: color,
        pointHoverBorderColor: '#fff',
        pointHoverBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: color,
        borderWidth: 1,
        callbacks: {
          label: (context: any) => {
            return `${title}: ${formatValue(context.parsed.y)}`;
          },
        },
      },
    },
    scales: {
      x: {
        display: false,
      },
      y: {
        display: false,
      },
    },
    interaction: {
      intersect: false,
      mode: 'index' as const,
    },
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-green-400';
      case 'down':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return '↗';
      case 'down':
        return '↘';
      default:
        return '→';
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:bg-card/80 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <div className={`flex items-center space-x-1 text-sm ${getTrendColor()}`}>
          <span>{getTrendIcon()}</span>
          <span>{change > 0 ? '+' : ''}{change.toFixed(2)}%</span>
        </div>
      </div>
      
      <div className="text-2xl font-bold text-foreground mb-4">
        {value}
      </div>
      
      <div className="h-20">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}
