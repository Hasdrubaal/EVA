'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getPoolById, formatCurrency, PoolData } from '@/lib/pools';
import { PriceChart } from '@/components/PriceChart';
import { LiquidityChart } from '@/components/LiquidityChart';
import { KPICard } from '@/components/KPICard';
import { ArrowLeft, ExternalLink, Copy, TrendingUp, TrendingDown, Activity, DollarSign } from 'lucide-react';

export default function PoolDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [pool, setPool] = useState<PoolData | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState<'1h' | '4h' | '1d' | '1w'>('1d');
  const [chartType, setChartType] = useState<'liquidity' | 'volume' | 'fees'>('liquidity');
  const [priceData, setPriceData] = useState<{timestamp: number, price: number, volume: number}[]>([]);
  const [liquidityData, setLiquidityData] = useState<{timestamp: number, liquidity: number, volume: number, fees: number}[]>([]);

  useEffect(() => {
    const poolId = params.id as string;
    const initialPool = getPoolById(poolId);
    
    if (!initialPool) {
      router.push('/');
      return;
    }
    
    setPool(initialPool);

    const fetchPoolData = async () => {
      try {
        // Fetch real-time pool data
        const response = await fetch(`/api/pools/${poolId}`);
        const data = await response.json();
        
        if (data) {
          setPool(prev => prev ? { ...prev, ...data } : null);
        }

        // Generate mock historical data for charts
        const now = Date.now();
        const mockPriceData = Array.from({ length: 100 }, (_, i) => ({
          timestamp: now - (100 - i) * (timeframe === '1h' ? 3600000 : timeframe === '4h' ? 14400000 : timeframe === '1d' ? 86400000 : 604800000),
          price: 0.001234 + Math.random() * 0.0005,
          volume: Math.random() * 1000000,
        }));
        
        const mockLiquidityData = Array.from({ length: 30 }, (_, i) => ({
          timestamp: now - (30 - i) * 86400000,
          liquidity: initialPool.liquidity + Math.random() * 1000000 - 500000,
          volume: Math.random() * 500000,
          fees: Math.random() * 10000,
        }));

        setPriceData(mockPriceData);
        setLiquidityData(mockLiquidityData);
      } catch (error) {
        console.error('Error fetching pool data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPoolData();
  }, [params.id, timeframe, router]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'Uniswap V3':
        return 'bg-pink-500/20 text-pink-400 border-pink-500/30';
      case 'Uniswap V4':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'PancakeSwap V3':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default:
        return 'bg-dark-500/20 text-dark-400 border-dark-500/30';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 gradient-orange rounded-full animate-pulse mx-auto mb-4"></div>
          <p className="text-dark-400">Loading pool data...</p>
        </div>
      </div>
    );
  }

  if (!pool) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-dark-400">Pool not found</p>
          <button 
            onClick={() => router.push('/')}
            className="mt-4 px-4 py-2 gradient-orange text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="mb-16">
        <button
          onClick={() => router.back()}
          className="flex items-center space-x-3 text-dark-400 hover:text-primary-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-lg">Back</span>
        </button>
        
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-6 mb-6">
              <div className="w-16 h-16 gradient-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">
                  {pool.tokenA.charAt(0)}
                </span>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-dark-50 mb-3">{pool.name}</h1>
                <span className={`inline-flex items-center px-4 py-2 rounded-full text-base font-medium border ${getPlatformColor(pool.platform)}`}>
                  {pool.platform}
                </span>
              </div>
            </div>
            <p className="text-dark-400 text-lg">
              Contract: {pool.address.slice(0, 6)}...{pool.address.slice(-4)}
              <button
                onClick={() => copyToClipboard(pool.address)}
                className="ml-3 p-2 hover:bg-dark-800 rounded-lg transition-colors"
              >
                <Copy className="w-5 h-5" />
              </button>
            </p>
          </div>
          
          <div className="flex space-x-4">
            <a
              href={`https://arbiscan.io/address/${pool.address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 px-6 py-3 glass rounded-lg hover:bg-dark-800/50 transition-colors"
            >
              <ExternalLink className="w-5 h-5" />
              <span className="text-lg">View on Arbiscan</span>
            </a>
          </div>
        </div>
      </div>

      {/* KPI Cards Section */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Pool Metrics</h2>
          <p className="text-lg text-gray-400">Real-time performance indicators</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard
            title="Total Liquidity"
            value={formatCurrency(pool.liquidity)}
            change={0}
            trend="neutral"
            icon={DollarSign}
          />
          <KPICard
            title="24h Volume"
            value={formatCurrency(pool.volume24h)}
            change={0}
            trend="neutral"
            icon={Activity}
          />
          <KPICard
            title="24h Fees"
            value={formatCurrency(pool.fees24h)}
            change={0}
            trend="neutral"
            icon={TrendingUp}
          />
          <KPICard
            title="APR"
            value={`${pool.apr.toFixed(2)}%`}
            change={0}
            trend="neutral"
            icon={TrendingDown}
          />
        </div>
      </section>

      {/* Section Separator */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-16"></div>

      {/* Charts Section */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Analytics</h2>
          <p className="text-lg text-gray-400">Historical data and trends</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <PriceChart
            data={priceData}
            pairName={pool.name}
            timeframe={timeframe}
            onTimeframeChange={setTimeframe}
          />
          <LiquidityChart
            data={liquidityData}
            pairName={pool.name}
            type={chartType}
            onTypeChange={setChartType}
          />
        </div>
      </section>

      {/* Section Separator */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-16"></div>

      {/* Pool Information Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Pool Details</h2>
          <p className="text-lg text-gray-400">Technical information and metadata</p>
        </div>
        <div className="glass rounded-xl p-10">
          <div className="px-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <div>
              <p className="text-base text-dark-400 mb-3">Base Token</p>
              <p className="text-xl font-semibold text-dark-50">{pool.tokenA}</p>
            </div>
            <div>
              <p className="text-base text-dark-400 mb-3">Quote Token</p>
              <p className="text-xl font-semibold text-dark-50">{pool.tokenB}</p>
            </div>
            <div>
              <p className="text-base text-dark-400 mb-3">Platform</p>
              <p className="text-xl font-semibold text-dark-50">{pool.platform}</p>
            </div>
            <div>
              <p className="text-base text-dark-400 mb-3">Pair Address</p>
              <p className="text-base font-mono text-dark-50 break-all">{pool.pairAddress}</p>
            </div>
            <div>
              <p className="text-base text-dark-400 mb-3">DEX ID</p>
              <p className="text-xl font-semibold text-dark-50">{pool.dexId}</p>
            </div>
            <div>
              <p className="text-base text-dark-400 mb-3">Last Updated</p>
              <p className="text-xl font-semibold text-dark-50">
                {new Date().toLocaleString()}
              </p>
            </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
