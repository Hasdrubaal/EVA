'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
// import 'chartjs-adapter-date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
  Filler
);

interface PriceData {
  timestamp: number;
  price: number;
  volume: number;
}

interface PriceChartProps {
  data: PriceData[];
  pairName: string;
  timeframe: '1h' | '4h' | '1d' | '1w';
  onTimeframeChange: (timeframe: '1h' | '4h' | '1d' | '1w') => void;
}

export function PriceChart({ data, pairName, timeframe, onTimeframeChange }: PriceChartProps) {
  const chartRef = useRef<ChartJS<'line'>>(null);

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    switch (timeframe) {
      case '1h':
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      case '4h':
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit' });
      case '1d':
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      case '1w':
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      default:
        return date.toLocaleString();
    }
  };

  const chartData = {
    labels: data.map(item => formatTime(item.timestamp)),
    datasets: [
      {
        label: 'Price',
        data: data.map(item => item.price),
        borderColor: '#f97316',
        backgroundColor: 'rgba(249, 115, 22, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: '#f97316',
        pointHoverBorderColor: '#ffffff',
        pointHoverBorderWidth: 2,
      },
    ],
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
          label: function(context: {parsed: {y: number}, dataIndex: number}) {
            const price = context.parsed.y;
            const index = context.dataIndex;
            const volume = data[index]?.volume || 0;
            return [
              `Price: $${price.toFixed(6)}`,
              `Volume: $${volume.toLocaleString()}`
            ];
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
            return '$' + Number(value).toFixed(6);
          },
        },
      },
    },
    elements: {
      point: {
        hoverBackgroundColor: '#f97316',
      },
    },
  };

  return (
    <div className="glass rounded-xl p-10">
      <div className="px-4 py-4">
        <div className="flex items-center justify-between mb-10">
        <div>
          <h3 className="text-2xl font-bold text-dark-50 mb-2">{pairName} Price Chart</h3>
          <p className="text-base text-dark-400">Interactive price and volume data</p>
        </div>
        <div className="flex space-x-3">
          {(['1h', '4h', '1d', '1w'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => onTimeframeChange(tf)}
              className={`px-4 py-2 text-base font-medium rounded-lg transition-colors ${
                timeframe === tf
                  ? 'bg-primary-600 text-white'
                  : 'text-dark-400 hover:text-primary-400 hover:bg-dark-800/50'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>
      
        <div className="h-96">
          <Line ref={chartRef} data={chartData} options={options} />
        </div>
      </div>
    </div>
  );
}
