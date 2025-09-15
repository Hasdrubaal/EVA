'use client';

import { useEffect, useState } from 'react';
import { KPICard } from '@/components/KPICard';
import { PriceChart } from '@/components/PriceChart';
import { LiquidityChart } from '@/components/LiquidityChart';
import { POOLS } from '@/lib/pools';
import { formatCurrency } from '@/lib/pools';
import { calculateTotalLiquidity, calculateTotalVolume24h, calculateTotalFees24h } from '@/lib/api';
import { TrendingUp, TrendingDown, Activity, DollarSign, BarChart3, PieChart } from 'lucide-react';

export default function AnalyticsPage() {
  const [poolsData, setPoolsData] = useState(POOLS);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState<'1h' | '4h' | '1d' | '1w'>('1d');
  const [chartType, setChartType] = useState<'liquidity' | 'volume' | 'fees'>('liquidity');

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
  const averageAPR = poolsData.length > 0 
    ? poolsData.reduce((sum, pool) => sum + pool.apr, 0) / poolsData.length 
    : 0;

  // Generate mock aggregated data for charts
  const now = Date.now();
  const mockPriceData = Array.from({ length: 100 }, (_, i) => ({
    timestamp: now - (100 - i) * (timeframe === '1h' ? 3600000 : timeframe === '4h' ? 14400000 : timeframe === '1d' ? 86400000 : 604800000),
    price: 0.001234 + Math.random() * 0.0005,
    volume: Math.random() * 5000000,
  }));

  const mockLiquidityData = Array.from({ length: 30 }, (_, i) => ({
    timestamp: now - (30 - i) * 86400000,
    liquidity: totalLiquidity + Math.random() * 2000000 - 1000000,
    volume: Math.random() * 2000000,
    fees: Math.random() * 50000,
  }));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 gradient-orange rounded-full animate-pulse mx-auto mb-4"></div>
          <p className="text-dark-400">Loading analytics data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-dark-50 mb-2">
          EVA Analytics
        </h1>
        <p className="text-dark-400">
          Comprehensive analytics and insights for all EVA liquidity pools
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard
          title="Total Liquidity"
          value={formatCurrency(totalLiquidity)}
          change={5.2}
          trend="up"
          icon={DollarSign}
          subtitle="Across all pools"
        />
        <KPICard
          title="24h Volume"
          value={formatCurrency(totalVolume24h)}
          change={-2.1}
          trend="down"
          icon={TrendingUp}
          subtitle="Trading activity"
        />
        <KPICard
          title="24h Fees"
          value={formatCurrency(totalFees24h)}
          change={8.7}
          trend="up"
          icon={Activity}
          subtitle="Protocol revenue"
        />
        <KPICard
          title="Average APR"
          value={`${averageAPR.toFixed(2)}%`}
          change={1.3}
          trend="up"
          icon={BarChart3}
          subtitle="Yield across pools"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <PriceChart
          data={mockPriceData}
          pairName="EVA Aggregate"
          timeframe={timeframe}
          onTimeframeChange={setTimeframe}
        />
        <LiquidityChart
          data={mockLiquidityData}
          pairName="EVA Aggregate"
          type={chartType}
          onTypeChange={setChartType}
        />
      </div>

      {/* Platform Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass rounded-xl p-6">
          <div className="px-4 py-4">
            <h3 className="text-xl font-bold text-dark-50 mb-4 text-center">Platform Performance</h3>
            <div className="space-y-4">
            {['Uniswap V3', 'Uniswap V4', 'PancakeSwap V3'].map((platform) => {
              const platformPools = poolsData.filter(pool => pool.platform === platform);
              const platformLiquidity = platformPools.reduce((sum, pool) => sum + pool.liquidity, 0);
              const platformVolume = platformPools.reduce((sum, pool) => sum + pool.volume24h, 0);
              const percentage = totalLiquidity > 0 ? (platformLiquidity / totalLiquidity) * 100 : 0;

              return (
                <div key={platform} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 gradient-orange rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-xs">
                        {platform.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-dark-50">{platform}</p>
                      <p className="text-sm text-dark-400">{platformPools.length} pools</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-dark-50">{formatCurrency(platformLiquidity)}</p>
                    <p className="text-sm text-dark-400">{percentage.toFixed(1)}%</p>
                  </div>
                </div>
              );
            })}
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="px-4 py-4">
            <h3 className="text-xl font-bold text-dark-50 mb-4 text-center">Top Performing Pools</h3>
            <div className="space-y-4">
            {poolsData
              .sort((a, b) => b.liquidity - a.liquidity)
              .slice(0, 5)
              .map((pool, index) => (
                <div key={pool.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 gradient-orange rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-xs">#{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-dark-50">{pool.name}</p>
                      <p className="text-sm text-dark-400">{pool.platform}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-dark-50">{formatCurrency(pool.liquidity)}</p>
                    <p className="text-sm text-dark-400">{pool.apr.toFixed(2)}% APR</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
