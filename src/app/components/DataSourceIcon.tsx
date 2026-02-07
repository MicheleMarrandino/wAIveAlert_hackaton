import { Cloud, Activity, Droplets, Heart, Newspaper, Plane } from 'lucide-react';

interface DataSourceIconProps {
  type: 'weather' | 'seismic' | 'hydro' | 'health' | 'news' | 'airplane';
  label?: string;
  size?: number;
  onClick?: () => void;
}

export function DataSourceIcon({ type, label, size = 60, onClick }: DataSourceIconProps) {
  const icons = {
    weather: Cloud,
    seismic: Activity,
    hydro: Droplets,
    health: Heart,
    news: Newspaper,
    airplane: Plane,
  };

  const Icon = icons[type];

  return (
    <div
      className={`flex flex-col items-center gap-2 ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-center rounded-lg bg-blue-50 p-3 transition-all hover:bg-blue-100 hover:scale-110 active:scale-95">
        <Icon size={size * 0.6} className="text-blue-600" />
      </div>
      {label && (
        <p className="text-xs text-center max-w-[80px] text-gray-600">{label}</p>
      )}
    </div>
  );
}
