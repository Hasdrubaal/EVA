import { NextRequest, NextResponse } from 'next/server';
import { getPoolById, POOLS } from '@/lib/pools';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const pool = getPoolById(id);
    
    if (!pool) {
      return NextResponse.json(
        { error: 'Pool not found' },
        { status: 404 }
      );
    }
    
    // Return the pool data with comprehensive mock real-time updates
    const baseVolume = Math.random() * 1000000 + 100000;
    const basePrice = 0.001234 + Math.random() * 0.0005;
    
    const mockUpdates = {
      // Basic metrics
      volume24h: baseVolume,
      fees24h: baseVolume * 0.003, // 0.3% fee
      apr: Math.random() * 50 + 5,
      liquidity: pool.liquidity + (Math.random() * 1000000 - 500000),
      
      // Price metrics
      priceUsd: basePrice,
      priceNative: basePrice / 3000, // Mock ETH price
      priceChange24h: (Math.random() - 0.5) * 20, // -10% to +10%
      priceChange1h: (Math.random() - 0.5) * 5, // -2.5% to +2.5%
      priceChange6h: (Math.random() - 0.5) * 10, // -5% to +5%
      
      // Transaction metrics
      txns24h: {
        buys: Math.floor(Math.random() * 500 + 100),
        sells: Math.floor(Math.random() * 500 + 100)
      },
      txns1h: {
        buys: Math.floor(Math.random() * 50 + 10),
        sells: Math.floor(Math.random() * 50 + 10)
      },
      txns6h: {
        buys: Math.floor(Math.random() * 200 + 50),
        sells: Math.floor(Math.random() * 200 + 50)
      },
      
      // Market metrics
      marketCap: Math.random() * 10000000 + 1000000,
      fdv: Math.random() * 50000000 + 5000000,
      
      // Liquidity depth
      baseTokenAmount: Math.random() * 1000000 + 100000,
      quoteTokenAmount: Math.random() * 1000000 + 100000,
      
      // Trading activity
      avgTradeSize: baseVolume / (Math.random() * 1000 + 100),
      tradingVelocity: baseVolume / pool.liquidity,
      
      // Time-based metrics
      volume1h: baseVolume * (Math.random() * 0.1 + 0.02),
      volume6h: baseVolume * (Math.random() * 0.3 + 0.1),
      fees1h: (baseVolume * (Math.random() * 0.1 + 0.02)) * 0.003,
      fees6h: (baseVolume * (Math.random() * 0.3 + 0.1)) * 0.003
    };
    
    return NextResponse.json({
      ...pool,
      ...mockUpdates,
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching pool data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch pool data' },
      { status: 500 }
    );
  }
}
