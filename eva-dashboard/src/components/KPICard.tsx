import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
  trend: 'up' | 'down' | 'neutral';
  subtitle?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
}

export function KPICard({ title, value, change, icon: Icon, trend, subtitle, changeType }: KPICardProps) {
  const getChangeColor = (change: number, trend: string) => {
    if (trend === 'neutral') return 'text-muted-foreground';
    return change >= 0 ? 'text-success' : 'text-destructive';
  };

  const getChangeIcon = (change: number, trend: string) => {
    if (trend === 'neutral') return Minus;
    return change >= 0 ? TrendingUp : TrendingDown;
  };

  const getStatusClass = (change: number, trend: string) => {
    if (trend === 'neutral') return 'status-info';
    return change >= 0 ? 'status-success' : 'status-error';
  };

  const ChangeIcon = getChangeIcon(change, trend);
  const changeColor = getChangeColor(change, trend);
  const statusClass = getStatusClass(change, trend);

  return (
    <div className="group relative bg-card border border-border rounded-xl p-8 h-full hover:shadow-lg hover:border-primary/20 hover:-translate-y-1 transition-all duration-300">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
      
      <div className="relative">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-base font-medium text-muted-foreground uppercase tracking-wider mb-4">
            {title}
          </h3>
          
          {/* Change indicator */}
          <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${statusClass}`}>
            <ChangeIcon className="w-3 h-3" />
            <span className={changeColor}>
              {Math.abs(change).toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Value */}
        <div className="text-center mb-6">
          <p className="text-4xl font-bold text-foreground">
            {value}
          </p>
        </div>

        {/* Trend line */}
        <div className="text-center">
          <div className="flex justify-center space-x-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={`w-1 h-4 rounded-full ${
                  change >= 0 ? 'bg-success' : 'bg-destructive'
                }`}
                style={{
                  height: `${Math.random() * 16 + 8}px`,
                  opacity: 0.7 + (Math.random() * 0.3)
                }}
              />
            ))}
          </div>
          
          <div className="text-xs text-muted-foreground">
            {trend === 'up' ? '↗ Growing' : trend === 'down' ? '↘ Declining' : '→ Stable'}
          </div>
        </div>
      </div>
    </div>
  );
}