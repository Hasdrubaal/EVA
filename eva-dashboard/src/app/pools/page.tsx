'use client';

import { useEffect, useState } from 'react';
import { PoolCard } from '@/components/PoolCard';
import { POOLS } from '@/lib/pools';
import { Search, Filter } from 'lucide-react';

export default function PoolsPage() {
  const [poolsData, setPoolsData] = useState(POOLS);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [platformFilter, setPlatformFilter] = useState('all');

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

  const filteredPools = poolsData.filter(pool => {
    const matchesSearch = pool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pool.platform.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pool.tokenA.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pool.tokenB.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPlatform = platformFilter === 'all' || pool.platform === platformFilter;
    
    return matchesSearch && matchesPlatform;
  });

  const platforms = ['all', ...Array.from(new Set(poolsData.map(pool => pool.platform)))];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 gradient-orange rounded-full animate-pulse mx-auto mb-4"></div>
          <p className="text-dark-400">Loading pools data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <section className="text-center mb-16">
        <h1 className="text-4xl font-bold text-dark-50 mb-6">
          All Liquidity Pools
        </h1>
        <p className="text-xl text-dark-400">
          Browse and analyze all EVA liquidity pools across different platforms
        </p>
      </section>

      {/* Filters Section */}
      <section className="mb-16">
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-400" />
            <input
              type="text"
              placeholder="Search pools by name, platform, or token..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-4 glass rounded-xl border border-dark-700 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 text-dark-50 placeholder-dark-400 text-lg"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-400" />
            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="pl-12 pr-10 py-4 glass rounded-xl border border-dark-700 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 text-dark-50 appearance-none bg-transparent text-lg"
            >
              {platforms.map(platform => (
                <option key={platform} value={platform} className="bg-dark-800">
                  {platform === 'all' ? 'All Platforms' : platform}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Section Separator */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-16"></div>

      {/* Results Summary */}
      <section className="mb-16">
        <div className="flex items-center justify-between">
          <div className="text-lg text-dark-400">
            Showing {filteredPools.length} of {poolsData.length} pools
          </div>
          <div className="text-lg text-dark-400">
            Total Liquidity: {filteredPools.reduce((sum, pool) => sum + pool.liquidity, 0).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
          </div>
        </div>
      </section>

      {/* Section Separator */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-16"></div>

      {/* Pools Grid Section */}
      <section>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-12">
          {filteredPools.map((pool) => (
            <PoolCard key={pool.id} pool={pool} />
          ))}
        </div>

        {filteredPools.length === 0 && (
          <div className="text-center py-24">
            <div className="w-20 h-20 gradient-orange rounded-full flex items-center justify-center mx-auto mb-8">
              <Search className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-dark-50 mb-4">No pools found</h3>
            <p className="text-lg text-dark-400">Try adjusting your search criteria or filters</p>
          </div>
        )}
      </section>
    </div>
  );
}
