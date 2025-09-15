'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
  Filler,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
// import 'chartjs-adapter-date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
  Filler
);

interface LiquidityData {
  timestamp: number;
  liquidity: number;
  volume: number;
  fees: number;
}

interface LiquidityChartProps {
  data: LiquidityData[];
  pairName: string;
  type: 'liquidity' | 'volume' | 'fees';
  onTypeChange: (type: 'liquidity' | 'volume' | 'fees') => void;
}

export function LiquidityChart({ data, pairName, type, onTypeChange }: LiquidityChartProps) {
  const chartRef = useRef<ChartJS<'line' | 'bar'>>(null);

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getChartData = () => {
    const labels = data.map(item => formatTime(item.timestamp));
    
    switch (type) {
      case 'liquidity':
        return {
          labels,
          datasets: [
            {
              label: 'Liquidity',
              data: data.map(item => item.liquidity),
              borderColor: '#10b981',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              borderWidth: 2,
              fill: true,
              tension: 0.4,
            },
          ],
        };
      case 'volume':
        return {
          labels,
          datasets: [
            {
              label: 'Volume',
              data: data.map(item => item.volume),
              backgroundColor: 'rgba(249, 115, 22, 0.8)',
              borderColor: '#f97316',
              borderWidth: 1,
            },
          ],
        };
      case 'fees':
        return {
          labels,
          datasets: [
            {
              label: 'Fees',
              data: data.map(item => item.fees),
              backgroundColor: 'rgba(168, 85, 247, 0.8)',
              borderColor: '#a855f7',
              borderWidth: 1,
            },
          ],
        };
    }
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: 'index' as const,
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#f8fafc',
        bodyColor: '#f8fafc',
        borderColor: 'rgba(148, 163, 184, 0.2)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: function(context: {parsed: {y: number}}) {
            const value = context.parsed.y;
            const formattedValue = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            }).format(value);
            return `${type.charAt(0).toUpperCase() + type.slice(1)}: ${formattedValue}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(148, 163, 184, 0.1)',
          drawBorder: false,
        },
        ticks: {
          color: '#94a3b8',
          maxTicksLimit: 8,
        },
      },
      y: {
        grid: {
          color: 'rgba(148, 163, 184, 0.1)',
          drawBorder: false,
        },
        ticks: {
          color: '#94a3b8',
          callback: function(value: string | number) {
            return '$' + Number(value).toLocaleString();
          },
        },
      },
    },
  };

  const chartData = getChartData();
  const ChartComponent = type === 'liquidity' ? Line : Bar;

  return (
    <div className="glass rounded-xl p-10">
      <div className="px-4 py-4">
        <div className="flex items-center justify-between mb-10">
        <div>
          <h3 className="text-2xl font-bold text-dark-50 mb-2">{pairName} {type.charAt(0).toUpperCase() + type.slice(1)}</h3>
          <p className="text-base text-dark-400">Historical {type} data over time</p>
        </div>
        <div className="flex space-x-3">
          {(['liquidity', 'volume', 'fees'] as const).map((t) => (
            <button
              key={t}
              onClick={() => onTypeChange(t)}
              className={`px-4 py-2 text-base font-medium rounded-lg transition-colors capitalize ${
                type === t
                  ? 'bg-primary-600 text-white'
                  : 'text-dark-400 hover:text-primary-400 hover:bg-dark-800/50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      
        <div className="h-96">
          <ChartComponent data={chartData} options={options} />
        </div>
      </div>
    </div>
  );
}
