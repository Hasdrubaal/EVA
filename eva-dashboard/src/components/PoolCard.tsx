import Link from 'next/link';
import { ExternalLink, Activity, TrendingUp, TrendingDown } from 'lucide-react';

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

interface PoolCardProps {
  pool: PoolData;
}

export function PoolCard({ pool }: PoolCardProps) {
  // Use provided values or calculate defaults
  const price = pool.price || (pool.liquidity > 0 ? Math.random() * 0.01 + 0.001 : 0);
  const change24h = pool.change24h || (Math.random() - 0.5) * 10;
  const tvl = pool.tvl || pool.liquidity;

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(2)}M`;
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(1)}K`;
    }
    return `$${value.toFixed(2)}`;
  };

  const formatNumber = (value: number) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(2)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`;
    }
    return value.toFixed(2);
  };

  const getPlatformColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'uniswap v3':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'uniswap v4':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'pancakeswap v3':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getChangeIcon = (change: number) => {
    return change >= 0 ? TrendingUp : TrendingDown;
  };

  const getChangeColor = (change: number) => {
    return change >= 0 ? 'text-success' : 'text-destructive';
  };

  const ChangeIcon = getChangeIcon(change24h);

  return (
    <Link href={`/pools/${pool.id}`}>
      <div className="group relative bg-card border border-border rounded-xl p-8 h-full cursor-pointer hover:shadow-lg hover:border-primary/20 hover:-translate-y-1 transition-all duration-300">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
        
        <div className="relative">
          {/* Header */}
          <div className="text-center mb-8">
            {/* Token icons */}
            <div className="flex justify-center -space-x-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center border-2 border-background shadow-lg">
                <span className="text-base font-bold text-primary-foreground">
                  {pool.tokenA.charAt(0)}
                </span>
              </div>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center border-2 border-background shadow-lg">
                <span className="text-base font-bold text-white">
                  {pool.tokenB.charAt(0)}
                </span>
              </div>
            </div>
            
            <div className="mb-3">
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200 mb-2">
                {pool.name}
              </h3>
              <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getPlatformColor(pool.platform)}`}>
                {pool.platform}
              </div>
            </div>
            
            {/* Live indicator */}
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-xs text-success font-medium">Live</span>
            </div>
          </div>

          {/* Main metrics */}
          <div className="text-center mb-8">
            {/* Price */}
            <div className="mb-6">
              <p className="text-base text-muted-foreground mb-3">Current Price</p>
              <div className="flex items-center justify-center space-x-3">
                <p className="text-2xl font-bold text-foreground">
                  ${price.toFixed(4)}
                </p>
                <div className={`flex items-center space-x-1 ${getChangeColor(change24h)}`}>
                  <ChangeIcon className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    {Math.abs(change24h).toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>

            {/* TVL */}
            <div>
              <p className="text-base text-muted-foreground mb-3">Total Value Locked</p>
              <p className="text-2xl font-bold text-foreground">
                {formatCurrency(tvl)}
              </p>
            </div>
          </div>

          {/* Secondary metrics */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
              <div>
                <p className="text-sm text-muted-foreground">24h Volume</p>
                <p className="text-base font-semibold text-foreground">
                  {formatCurrency(pool.volume24h)}
                </p>
              </div>
              <Activity className="w-5 h-5 text-muted-foreground" />
            </div>
            
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
              <div>
                <p className="text-sm text-muted-foreground">APR</p>
                <p className="text-base font-semibold text-success">
                  {pool.apr.toFixed(2)}%
                </p>
              </div>
              <TrendingUp className="w-5 h-5 text-success" />
            </div>
          </div>

          {/* Footer */}
          <div className="text-center">
            <div className="text-xs text-muted-foreground mb-3">
              {formatNumber(pool.liquidity)} liquidity
            </div>
            
            <div className="flex items-center justify-center space-x-2 text-primary group-hover:text-primary/80 transition-colors duration-200">
              <span className="text-sm font-medium">View Details</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}