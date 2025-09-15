'use client';

import { useEffect, useState } from 'react';
import { PriceChart } from '@/components/PriceChart';
import { LiquidityChart } from '@/components/LiquidityChart';
import { KPICard } from '@/components/KPICard';
import { POOLS } from '@/lib/pools';
import { formatCurrency } from '@/lib/pools';
import { calculateTotalLiquidity, calculateTotalVolume24h, calculateTotalFees24h } from '@/lib/api';
import { TrendingUp, TrendingDown, Activity, DollarSign, BarChart3, Target } from 'lucide-react';

export default function TrendsPage() {
  const [poolsData, setPoolsData] = useState(POOLS);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState<'1h' | '4h' | '1d' | '1w'>('1d');
  const [chartType, setChartType] = useState<'liquidity' | 'volume' | 'fees'>('liquidity');
  const [selectedMetric, setSelectedMetric] = useState<'price' | 'volume' | 'liquidity'>('price');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/pools');
        const data = await response.json();
        setPoolsData(data);
      } catch (error) {
        console.error('Error fetching pools data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    // Refresh data every 5 minutes
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  const totalLiquidity = calculateTotalLiquidity(poolsData);
  const totalVolume24h = calculateTotalVolume24h(poolsData);
  const totalFees24h = calculateTotalFees24h(poolsData);

  // Generate mock trend data
  const now = Date.now();
  const mockTrendData = Array.from({ length: 100 }, (_, i) => ({
    timestamp: now - (100 - i) * (timeframe === '1h' ? 3600000 : timeframe === '4h' ? 14400000 : timeframe === '1d' ? 86400000 : 604800000),
    price: 0.001234 + Math.sin(i / 10) * 0.0002 + Math.random() * 0.0001,
    volume: Math.random() * 3000000 + Math.sin(i / 15) * 500000,
    liquidity: totalLiquidity + Math.sin(i / 20) * 1000000 + Math.random() * 200000,
  }));

  const mockLiquidityData = Array.from({ length: 30 }, (_, i) => ({
    timestamp: now - (30 - i) * 86400000,
    liquidity: totalLiquidity + Math.sin(i / 5) * 2000000 + Math.random() * 500000,
    volume: Math.random() * 1500000 + Math.sin(i / 8) * 300000,
    fees: Math.random() * 25000 + Math.sin(i / 10) * 5000,
  }));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 gradient-orange rounded-full animate-pulse mx-auto mb-4"></div>
          <p className="text-dark-400">Loading trends data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-dark-50 mb-2">
          Market Trends
        </h1>
        <p className="text-dark-400">
          Track price movements, volume trends, and liquidity patterns across all EVA pools
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard
          title="Price Trend"
          value="+12.5%"
          change={12.5}
          trend="up"
          icon={TrendingUp}
          subtitle="24h change"
        />
        <KPICard
          title="Volume Trend"
          value={formatCurrency(totalVolume24h)}
          change={-5.2}
          trend="down"
          icon={Activity}
          subtitle="vs yesterday"
        />
        <KPICard
          title="Liquidity Growth"
          value="+8.3%"
          change={8.3}
          trend="up"
          icon={DollarSign}
          subtitle="vs last week"
        />
        <KPICard
          title="Market Cap"
          value="$25.6M"
          change={15.7}
          trend="up"
          icon={Target}
          subtitle="estimated"
        />
      </div>

      {/* Metric Selector */}
      <div className="flex justify-center mb-8">
        <div className="glass rounded-lg p-1 flex">
          {(['price', 'volume', 'liquidity'] as const).map((metric) => (
            <button
              key={metric}
              onClick={() => setSelectedMetric(metric)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors capitalize ${
                selectedMetric === metric
                  ? 'bg-primary-600 text-white'
                  : 'text-dark-400 hover:text-primary-400 hover:bg-dark-800/50'
              }`}
            >
              {metric}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chart */}
      <div className="mb-8">
        {selectedMetric === 'price' ? (
          <PriceChart
            data={mockTrendData}
            pairName="EVA Market Trends"
            timeframe={timeframe}
            onTimeframeChange={setTimeframe}
          />
        ) : (
          <LiquidityChart
            data={mockLiquidityData}
            pairName="EVA Market Trends"
            type={selectedMetric as 'liquidity' | 'volume' | 'fees'}
            onTypeChange={setChartType}
          />
        )}
      </div>

      {/* Trend Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass rounded-xl p-6">
          <div className="px-4 py-4">
            <h3 className="text-xl font-bold text-dark-50 mb-4 text-center">Key Insights</h3>
            <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
              <div>
                <p className="font-semibold text-dark-50">Strong Liquidity Growth</p>
                <p className="text-sm text-dark-400">
                  Total liquidity increased by 8.3% over the past week, indicating growing confidence in EVA token.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
              <div>
                <p className="font-semibold text-dark-50">Volume Consolidation</p>
                <p className="text-sm text-dark-400">
                  Trading volume has stabilized after recent volatility, suggesting market maturity.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-orange-400 rounded-full mt-2"></div>
              <div>
                <p className="font-semibold text-dark-50">Platform Diversification</p>
                <p className="text-sm text-dark-400">
                  Liquidity is well-distributed across Uniswap V3, V4, and PancakeSwap platforms.
                </p>
              </div>
            </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="px-4 py-4">
            <h3 className="text-xl font-bold text-dark-50 mb-4 text-center">Market Signals</h3>
            <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-dark-400">Price Momentum</span>
              <span className="text-green-400 font-semibold">Bullish ↗</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dark-400">Volume Trend</span>
              <span className="text-yellow-400 font-semibold">Neutral →</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dark-400">Liquidity Health</span>
              <span className="text-green-400 font-semibold">Strong ✓</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dark-400">Market Depth</span>
              <span className="text-blue-400 font-semibold">Deep</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dark-400">Volatility</span>
              <span className="text-orange-400 font-semibold">Moderate</span>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
