'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getPoolById, formatCurrency, PoolData } from '@/lib/pools';
import { PriceChart } from '@/components/PriceChart';
import { LiquidityChart } from '@/components/LiquidityChart';
import { KPICard } from '@/components/KPICard';
import { ProgressChart } from '@/components/ProgressChart';
import { ArrowLeft, ExternalLink, Copy, TrendingUp, TrendingDown, Activity, DollarSign, Users, BarChart3, Target, Zap, Coins, TrendingUp as TrendingUpIcon } from 'lucide-react';

export default function PoolDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [pool, setPool] = useState<PoolData | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState<'1h' | '4h' | '1d' | '1w'>('1d');
  const [chartType, setChartType] = useState<'liquidity' | 'volume' | 'fees'>('liquidity');
  const [priceData, setPriceData] = useState<{timestamp: number, price: number, volume: number}[]>([]);
  const [liquidityData, setLiquidityData] = useState<{timestamp: number, liquidity: number, volume: number, fees: number}[]>([]);
  const [progressData, setProgressData] = useState<{
    liquidity: {timestamp: number, value: number}[];
    volume: {timestamp: number, value: number}[];
    price: {timestamp: number, value: number}[];
    fees: {timestamp: number, value: number}[];
    transactions: {timestamp: number, value: number}[];
    marketCap: {timestamp: number, value: number}[];
  }>({
    liquidity: [],
    volume: [],
    price: [],
    fees: [],
    transactions: [],
    marketCap: []
  });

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
        const chartNow = Date.now();
        const mockPriceData = Array.from({ length: 100 }, (_, i) => ({
          timestamp: chartNow - (100 - i) * (timeframe === '1h' ? 3600000 : timeframe === '4h' ? 14400000 : timeframe === '1d' ? 86400000 : 604800000),
          price: 0.001234 + Math.random() * 0.0005,
          volume: Math.random() * 1000000,
        }));
        
        const mockLiquidityData = Array.from({ length: 30 }, (_, i) => ({
          timestamp: chartNow - (30 - i) * 86400000,
          liquidity: initialPool.liquidity + Math.random() * 1000000 - 500000,
          volume: Math.random() * 500000,
          fees: Math.random() * 10000,
        }));

        setPriceData(mockPriceData);
        setLiquidityData(mockLiquidityData);

        // Generate progress chart data (last 24 hours, hourly data points)
        const progressNow = Date.now();
        const progressChartData = {
          liquidity: Array.from({ length: 24 }, (_, i) => ({
            timestamp: progressNow - (24 - i) * 3600000,
            value: initialPool.liquidity + Math.random() * 200000 - 100000
          })),
          volume: Array.from({ length: 24 }, (_, i) => ({
            timestamp: progressNow - (24 - i) * 3600000,
            value: Math.random() * 100000 + 10000
          })),
          price: Array.from({ length: 24 }, (_, i) => ({
            timestamp: progressNow - (24 - i) * 3600000,
            value: 0.001234 + Math.random() * 0.0005
          })),
          fees: Array.from({ length: 24 }, (_, i) => ({
            timestamp: progressNow - (24 - i) * 3600000,
            value: Math.random() * 1000 + 100
          })),
          transactions: Array.from({ length: 24 }, (_, i) => ({
            timestamp: progressNow - (24 - i) * 3600000,
            value: Math.random() * 50 + 10
          })),
          marketCap: Array.from({ length: 24 }, (_, i) => ({
            timestamp: progressNow - (24 - i) * 3600000,
            value: Math.random() * 5000000 + 1000000
          }))
        };
        setProgressData(progressChartData);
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

      {/* Charts Section - Moved to Top */}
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

      {/* Progress Charts Section */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Key Metrics Trends</h2>
          <p className="text-lg text-gray-400">24-hour progress charts for critical indicators</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProgressChart
            title="Liquidity"
            value={formatCurrency(pool.liquidity)}
            change={Math.random() * 10 - 5}
            trend={Math.random() > 0.5 ? "up" : "down"}
            data={progressData.liquidity}
            color="#f97316"
            formatValue={(val) => formatCurrency(val)}
          />
          <ProgressChart
            title="Volume (24h)"
            value={formatCurrency(pool.volume24h)}
            change={Math.random() * 20 - 10}
            trend={Math.random() > 0.5 ? "up" : "down"}
            data={progressData.volume}
            color="#10b981"
            formatValue={(val) => formatCurrency(val)}
          />
          <ProgressChart
            title="Price"
            value={`$${(pool as any).priceUsd?.toFixed(6) || 'N/A'}`}
            change={(pool as any).priceChange24h || 0}
            trend={(pool as any).priceChange24h >= 0 ? "up" : "down"}
            data={progressData.price}
            color="#3b82f6"
            formatValue={(val) => `$${val.toFixed(6)}`}
          />
          <ProgressChart
            title="Fees (24h)"
            value={formatCurrency(pool.fees24h)}
            change={Math.random() * 15 - 7.5}
            trend={Math.random() > 0.5 ? "up" : "down"}
            data={progressData.fees}
            color="#8b5cf6"
            formatValue={(val) => formatCurrency(val)}
          />
          <ProgressChart
            title="Transactions"
            value={`${(pool as any).txns24h?.buys + (pool as any).txns24h?.sells || 0}`}
            change={Math.random() * 30 - 15}
            trend={Math.random() > 0.5 ? "up" : "down"}
            data={progressData.transactions}
            color="#f59e0b"
            formatValue={(val) => Math.round(val).toString()}
          />
          <ProgressChart
            title="Market Cap"
            value={formatCurrency((pool as any).marketCap || 0)}
            change={Math.random() * 25 - 12.5}
            trend={Math.random() > 0.5 ? "up" : "down"}
            data={progressData.marketCap}
            color="#ef4444"
            formatValue={(val) => formatCurrency(val)}
          />
        </div>
      </section>

      {/* Section Separator */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-16"></div>

      {/* Basic KPI Cards Section */}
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

      {/* Price Performance Section */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Price Performance</h2>
          <p className="text-lg text-gray-400">Price changes across different timeframes</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard
            title="Current Price"
            value={`$${(pool as any).priceUsd?.toFixed(6) || 'N/A'}`}
            change={0}
            trend="neutral"
            icon={Target}
          />
          <KPICard
            title="1h Change"
            value={`${((pool as any).priceChange1h || 0).toFixed(2)}%`}
            change={(pool as any).priceChange1h || 0}
            trend={((pool as any).priceChange1h || 0) >= 0 ? "up" : "down"}
            icon={TrendingUpIcon}
          />
          <KPICard
            title="6h Change"
            value={`${((pool as any).priceChange6h || 0).toFixed(2)}%`}
            change={(pool as any).priceChange6h || 0}
            trend={((pool as any).priceChange6h || 0) >= 0 ? "up" : "down"}
            icon={TrendingUpIcon}
          />
          <KPICard
            title="24h Change"
            value={`${((pool as any).priceChange24h || 0).toFixed(2)}%`}
            change={(pool as any).priceChange24h || 0}
            trend={((pool as any).priceChange24h || 0) >= 0 ? "up" : "down"}
            icon={TrendingUpIcon}
          />
        </div>
      </section>

      {/* Transaction Metrics Section */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Transaction Metrics</h2>
          <p className="text-lg text-gray-400">Buy/sell activity and trading patterns</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard
            title="24h Buys"
            value={`${(pool as any).txns24h?.buys || 0}`}
            change={0}
            trend="neutral"
            icon={TrendingUp}
          />
          <KPICard
            title="24h Sells"
            value={`${(pool as any).txns24h?.sells || 0}`}
            change={0}
            trend="neutral"
            icon={TrendingDown}
          />
          <KPICard
            title="Buy/Sell Ratio"
            value={`${((pool as any).txns24h?.buys / ((pool as any).txns24h?.sells || 1)).toFixed(2)}`}
            change={0}
            trend="neutral"
            icon={BarChart3}
          />
          <KPICard
            title="Avg Trade Size"
            value={formatCurrency((pool as any).avgTradeSize || 0)}
            change={0}
            trend="neutral"
            icon={Users}
          />
        </div>
      </section>

      {/* Market Metrics Section */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Market Metrics</h2>
          <p className="text-lg text-gray-400">Market cap, valuation, and liquidity depth</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard
            title="Market Cap"
            value={formatCurrency((pool as any).marketCap || 0)}
            change={0}
            trend="neutral"
            icon={Target}
          />
          <KPICard
            title="FDV"
            value={formatCurrency((pool as any).fdv || 0)}
            change={0}
            trend="neutral"
            icon={Coins}
          />
          <KPICard
            title="Trading Velocity"
            value={`${((pool as any).tradingVelocity || 0).toFixed(2)}x`}
            change={0}
            trend="neutral"
            icon={Zap}
          />
          <KPICard
            title="Price (ETH)"
            value={`${((pool as any).priceNative || 0).toFixed(8)}`}
            change={0}
            trend="neutral"
            icon={Coins}
          />
        </div>
      </section>

      {/* Liquidity Depth Section */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Liquidity Depth</h2>
          <p className="text-lg text-gray-400">Token amounts and liquidity distribution</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard
            title="Base Token Amount"
            value={formatCurrency((pool as any).baseTokenAmount || 0)}
            change={0}
            trend="neutral"
            icon={Coins}
          />
          <KPICard
            title="Quote Token Amount"
            value={formatCurrency((pool as any).quoteTokenAmount || 0)}
            change={0}
            trend="neutral"
            icon={Coins}
          />
          <KPICard
            title="1h Volume"
            value={formatCurrency((pool as any).volume1h || 0)}
            change={0}
            trend="neutral"
            icon={Activity}
          />
          <KPICard
            title="6h Volume"
            value={formatCurrency((pool as any).volume6h || 0)}
            change={0}
            trend="neutral"
            icon={Activity}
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
