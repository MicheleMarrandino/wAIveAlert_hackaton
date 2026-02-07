import { motion } from 'motion/react';
import { AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';

interface PredictionCardProps {
  title: string;
  subtitle: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  value: number;
  trend: 'up' | 'down' | 'stable';
}

export function PredictionCard({ title, subtitle, riskLevel, value, trend }: PredictionCardProps) {
  const riskColors = {
    low: 'border-green-500 bg-green-50',
    medium: 'border-yellow-500 bg-yellow-50',
    high: 'border-orange-500 bg-orange-50',
    critical: 'border-red-500 bg-red-50',
  };

  const riskTextColors = {
    low: 'text-green-700',
    medium: 'text-yellow-700',
    high: 'text-orange-700',
    critical: 'text-red-700',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`rounded-lg border-2 p-4 ${riskColors[riskLevel]} cursor-pointer transition-all`}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className={`font-semibold ${riskTextColors[riskLevel]}`}>{title}</h3>
        {riskLevel === 'critical' || riskLevel === 'high' ? (
          <AlertTriangle className={riskTextColors[riskLevel]} size={20} />
        ) : null}
      </div>
      <p className="text-xs text-gray-600 mb-3">{subtitle}</p>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold">{value}%</p>
          <p className="text-xs uppercase tracking-wide text-gray-500">{riskLevel} Risk</p>
        </div>
        {trend === 'up' && <TrendingUp className="text-red-500" size={24} />}
        {trend === 'down' && <TrendingDown className="text-green-500" size={24} />}
      </div>
    </motion.div>
  );
}
