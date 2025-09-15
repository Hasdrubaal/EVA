'use client';

import { useState, useEffect } from 'react';
import { KPICard } from '@/components/KPICard';
import { PoolCard } from '@/components/PoolCard';
import { TrendingUp, DollarSign, Activity, Users } from 'lucide-react';

interface PoolData {
  id: string;
  name: string;
  platform: 'Uniswap V3' | 'Uniswap V4' | 'PancakeSwap V3';
  address: string;
  tokenA: string;
  tokenB: string;
  liquidity: number;
  volume24h: number;
  apr: number;
  fees24h: number;
  pairAddress: string;
  dexId: string;
  price?: number;
  change24h?: number;
  tvl?: number;
}

interface KPIData {
  totalLiquidity: number;
  totalVolume: number;
  totalFees: number;
  totalPools: number;
  liquidityChange: number;
  volumeChange: number;
  feesChange: number;
  poolsChange: number;
}

export default function Dashboard() {
  const [poolsData, setPoolsData] = useState<PoolData[]>([]);
  const [kpiData, setKpiData] = useState<KPIData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/pools');
        const data = await response.json();
        setPoolsData(data.pools || []);
        setKpiData(data.kpis || null);
        setLastUpdated(new Date());
      } catch (error) {
        console.error('Failed to fetch pool data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const kpiCards = [
    {
      title: 'Total Liquidity',
      value: kpiData?.totalLiquidity ? `$${(kpiData.totalLiquidity / 1000000).toFixed(2)}M` : 'Loading...',
      change: kpiData?.liquidityChange || 0,
      icon: DollarSign,
      trend: 'up' as const,
    },
    {
      title: '24h Volume',
      value: kpiData?.totalVolume ? `$${(kpiData.totalVolume / 1000000).toFixed(2)}M` : 'Loading...',
      change: kpiData?.volumeChange || 0,
      icon: TrendingUp,
      trend: 'up' as const,
    },
    {
      title: '24h Fees',
      value: kpiData?.totalFees ? `$${(kpiData.totalFees / 1000).toFixed(1)}K` : 'Loading...',
      change: kpiData?.feesChange || 0,
      icon: Activity,
      trend: 'up' as const,
    },
    {
      title: 'Active Pools',
      value: kpiData?.totalPools?.toString() || '0',
      change: kpiData?.poolsChange || 0,
      icon: Users,
      trend: 'neutral' as const,
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full">
      {/* Hero Section */}
      <section className="relative section-spacing">
        <div className="w-full max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="text-center max-w-9xl">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-primary">Live Data</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-center">
                <span className="gradient-text">EVA Coin</span>
                <br />
                <span className="text-foreground">Transparency Dashboard</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-6xl mx-auto text-center text-balance">
                Real-time insights into EVA token liquidity pools across Uniswap and PancakeSwap. 
                Track performance, analyze trends, and monitor DeFi activity.
              </p>
              
              <div className="glass rounded-2xl p-6 max-w-md mx-auto">
                <p className="text-sm text-muted-foreground mb-1 text-center">Last Updated</p>
                <p className="text-lg font-semibold text-foreground text-center">
                  {lastUpdated.toLocaleTimeString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Section */}
      <section className="section-spacing bg-muted/30">
        <div className="w-full max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-12">
            <div className="text-center max-w-6xl">
              <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Key Metrics</h2>
              <p className="text-lg text-muted-foreground text-center">
                Overview of EVA token performance across all liquidity pools
              </p>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl">
              {kpiCards.map((kpi, index) => (
                <div key={kpi.title} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <KPICard
                    title={kpi.title}
                    value={kpi.value}
                    change={kpi.change}
                    icon={kpi.icon}
                    trend={kpi.trend}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pools Section */}
      <section className="section-spacing">
        <div className="w-full max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-12">
            <div className="text-center max-w-[95%]">
              <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Liquidity Pools</h2>
              <p className="text-lg text-muted-foreground text-center">
                Detailed view of all EVA token liquidity pools
              </p>
            </div>
          </div>
          
          {poolsData.length > 0 ? (
            <div className="flex justify-center">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8 max-w-[95%]">
                {poolsData.map((pool, index) => (
                  <div key={pool.id} className="animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
                    <PoolCard pool={pool} />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-24">
              <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-muted flex items-center justify-center">
                <Activity className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">No Pools Found</h3>
              <p className="text-muted-foreground">
                Unable to load pool data. Please try refreshing the page.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
        <div className="w-full max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <p className="text-muted-foreground text-center">
              © 2024 EVA Coin Dashboard. Real-time data powered by DexScreener API.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}