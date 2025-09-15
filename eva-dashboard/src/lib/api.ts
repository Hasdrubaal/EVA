import axios from 'axios';
import { PoolData, POOLS } from './pools';

const DEXSCREENER_API = 'https://api.dexscreener.com/latest/dex';

export interface DexScreenerPair {
  chainId: string;
  dexId: string;
  url: string;
  pairAddress: string;
  baseToken: {
    address: string;
    name: string;
    symbol: string;
  };
  quoteToken: {
    address: string;
    name: string;
    symbol: string;
  };
  priceNative: string;
  priceUsd: string;
  txns: {
    m5: { buys: number; sells: number };
    h1: { buys: number; sells: number };
    h6: { buys: number; sells: number };
    h24: { buys: number; sells: number };
  };
  volume: {
    h24: number;
    h6: number;
    h1: number;
    m5: number;
  };
  priceChange: {
    m5: number;
    h1: number;
    h6: number;
    h24: number;
  };
  liquidity: {
    usd: number;
    base: number;
    quote: number;
  };
  fdv: number;
  marketCap: number;
  pairCreatedAt: number;
}

export interface DexScreenerResponse {
  schemaVersion: string;
  pairs: DexScreenerPair[];
}

export async function fetchPoolData(poolAddress: string): Promise<DexScreenerPair | null> {
  try {
    const response = await axios.get<DexScreenerResponse>(
      `${DEXSCREENER_API}/pairs/arbitrum/${poolAddress}`
    );
    
    if (response.data.pairs && response.data.pairs.length > 0) {
      return response.data.pairs[0];
    }
    return null;
  } catch (error) {
    console.error(`Error fetching data for pool ${poolAddress}:`, error);
    return null;
  }
}

export async function fetchAllPoolsData(): Promise<(PoolData & { dexScreenerData?: DexScreenerPair })[]> {
  const poolsWithData = await Promise.all(
    POOLS.map(async (pool) => {
      const dexScreenerData = await fetchPoolData(pool.address);
      
      if (dexScreenerData) {
        return {
          ...pool,
          liquidity: dexScreenerData.liquidity.usd,
          volume24h: dexScreenerData.volume.h24,
          fees24h: dexScreenerData.volume.h24 * 0.003, // Assuming 0.3% fee
          price: parseFloat(dexScreenerData.priceUsd),
          change24h: dexScreenerData.priceChange.h24,
          tvl: dexScreenerData.liquidity.usd,
          dexScreenerData
        };
      }
      
      return pool;
    })
  );

  return poolsWithData;
}

export async function fetchPoolHistoricalData(poolAddress: string, timeframe: string = '24h') {
  try {
    // This would typically come from a different API endpoint for historical data
    // For now, we'll return mock data
    const response = await axios.get(
      `https://api.dexscreener.com/latest/dex/tokens/${poolAddress}`
    );
    
    return response.data;
  } catch (error) {
    console.error(`Error fetching historical data for pool ${poolAddress}:`, error);
    return null;
  }
}

export function calculateTotalLiquidity(pools: PoolData[]): number {
  return pools.reduce((total, pool) => total + pool.liquidity, 0);
}

export function calculateTotalVolume24h(pools: PoolData[]): number {
  return pools.reduce((total, pool) => total + pool.volume24h, 0);
}

export function calculateTotalFees24h(pools: PoolData[]): number {
  return pools.reduce((total, pool) => total + pool.fees24h, 0);
}
