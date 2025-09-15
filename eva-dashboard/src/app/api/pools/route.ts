import { NextResponse } from 'next/server';
import { fetchAllPoolsData } from '@/lib/api';
import { POOLS } from '@/lib/pools';

export async function GET() {
  try {
    const poolsData = await fetchAllPoolsData();
    
    // Calculate KPIs from the pools data
    const totalLiquidity = poolsData.reduce((sum, pool) => sum + pool.liquidity, 0);
    const totalVolume = poolsData.reduce((sum, pool) => sum + pool.volume24h, 0);
    const totalFees = poolsData.reduce((sum, pool) => sum + pool.fees24h, 0);
    const totalPools = poolsData.length;
    
    // Mock some changes for demo purposes
    const kpis = {
      totalLiquidity,
      totalVolume,
      totalFees,
      totalPools,
      liquidityChange: Math.random() * 10 - 5,
      volumeChange: Math.random() * 20 - 10,
      feesChange: Math.random() * 15 - 7.5,
      poolsChange: 0
    };

    return NextResponse.json({
      pools: poolsData,
      kpis: kpis
    });
  } catch (error) {
    console.error('Error fetching pools data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch pools data' },
      { status: 500 }
    );
  }
}
