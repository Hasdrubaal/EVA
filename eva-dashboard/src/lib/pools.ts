export interface PoolData {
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
}

export const POOLS: PoolData[] = [
  {
    id: 'uniswap-v3-eva-wbtc-1',
    name: 'EVA / wBTC',
    platform: 'Uniswap V3',
    address: '0x076994463d511adbe0c113b93dcb084a839b0d80',
    tokenA: 'EVA',
    tokenB: 'wBTC',
    liquidity: 9800000,
    volume24h: 0,
    apr: 0,
    fees24h: 0,
    pairAddress: '0x076994463d511adbe0c113b93dcb084a839b0d80',
    dexId: 'uniswap_v3'
  },
  {
    id: 'pancakeswap-v3-eva-wbtc-1',
    name: 'EVA / wBTC',
    platform: 'PancakeSwap V3',
    address: '0x57dF9434CAb6Bc174899287Fad42058dA712AE85',
    tokenA: 'EVA',
    tokenB: 'wBTC',
    liquidity: 5300000,
    volume24h: 0,
    apr: 0,
    fees24h: 0,
    pairAddress: '0x57dF9434CAb6Bc174899287Fad42058dA712AE85',
    dexId: 'pancakeswap_v3'
  },
  {
    id: 'uniswap-v3-eva-wbtc-2',
    name: 'EVA / wBTC',
    platform: 'Uniswap V3',
    address: '0x42a4755709DD1bBfe959b3DeA7200D4cB4f357D1',
    tokenA: 'EVA',
    tokenB: 'wBTC',
    liquidity: 4800000,
    volume24h: 0,
    apr: 0,
    fees24h: 0,
    pairAddress: '0x42a4755709DD1bBfe959b3DeA7200D4cB4f357D1',
    dexId: 'uniswap_v3'
  },
  {
    id: 'pancakeswap-v3-eva-wbtc-2',
    name: 'EVA / wBTC',
    platform: 'PancakeSwap V3',
    address: '0x6e8aa7b2c5e2cef6969e0e45f245758a9510a7fe',
    tokenA: 'EVA',
    tokenB: 'wBTC',
    liquidity: 2400000,
    volume24h: 0,
    apr: 0,
    fees24h: 0,
    pairAddress: '0x6e8aa7b2c5e2cef6969e0e45f245758a9510a7fe',
    dexId: 'pancakeswap_v3'
  },
  {
    id: 'pancakeswap-v3-eva-usdt',
    name: 'EVA / USDT',
    platform: 'PancakeSwap V3',
    address: '0xDEBbddaeAA449167839adA6E3950fAeA2b66f1F8',
    tokenA: 'EVA',
    tokenB: 'USDT',
    liquidity: 991000,
    volume24h: 0,
    apr: 0,
    fees24h: 0,
    pairAddress: '0xDEBbddaeAA449167839adA6E3950fAeA2b66f1F8',
    dexId: 'pancakeswap_v3'
  },
  {
    id: 'uniswap-v3-eva-eth',
    name: 'EVA / ETH',
    platform: 'Uniswap V3',
    address: '0x18Aa3faEEdB077Aa604D748587093ADcc9c5172B',
    tokenA: 'EVA',
    tokenB: 'ETH',
    liquidity: 711000,
    volume24h: 0,
    apr: 0,
    fees24h: 0,
    pairAddress: '0x18Aa3faEEdB077Aa604D748587093ADcc9c5172B',
    dexId: 'uniswap_v3'
  },
  {
    id: 'uniswap-v4-eva-wbtc',
    name: 'EVA / wBTC',
    platform: 'Uniswap V4',
    address: '0x360E68faCcca8cA495c1B759Fd9EEe466db9FB32',
    tokenA: 'EVA',
    tokenB: 'wBTC',
    liquidity: 3600000,
    volume24h: 0,
    apr: 0,
    fees24h: 0,
    pairAddress: '0x360E68faCcca8cA495c1B759Fd9EEe466db9FB32',
    dexId: 'uniswap_v4'
  }
];

export function getPoolById(id: string): PoolData | undefined {
  return POOLS.find(pool => pool.id === id);
}

export function formatCurrency(value: number | string | undefined | null): string {
  // Convert to number and handle various input types
  const numValue = typeof value === 'string' ? parseFloat(value) : (value || 0);
  
  // Check if the value is a valid number
  if (isNaN(numValue) || !isFinite(numValue)) {
    return '$0.00';
  }
  
  if (numValue >= 1000000) {
    return `$${(numValue / 1000000).toFixed(1)}M`;
  } else if (numValue >= 1000) {
    return `$${(numValue / 1000).toFixed(1)}K`;
  }
  return `$${numValue.toFixed(2)}`;
}

export function formatNumber(value: number | string | undefined | null): string {
  // Convert to number and handle various input types
  const numValue = typeof value === 'string' ? parseFloat(value) : (value || 0);
  
  // Check if the value is a valid number
  if (isNaN(numValue) || !isFinite(numValue)) {
    return '0.00';
  }
  
  if (numValue >= 1000000) {
    return `${(numValue / 1000000).toFixed(1)}M`;
  } else if (numValue >= 1000) {
    return `${(numValue / 1000).toFixed(1)}K`;
  }
  return numValue.toFixed(2);
}
