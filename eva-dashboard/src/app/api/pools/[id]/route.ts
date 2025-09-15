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
    
    // Return the pool data with some mock real-time updates
    const mockUpdates = {
      volume24h: Math.random() * 1000000 + 100000,
      fees24h: Math.random() * 10000 + 1000,
      apr: Math.random() * 50 + 5,
      liquidity: pool.liquidity + (Math.random() * 1000000 - 500000)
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
