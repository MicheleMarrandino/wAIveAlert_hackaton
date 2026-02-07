import { Users, School, Plane, Siren } from 'lucide-react';

interface TargetGroupIconProps {
  type: 'family' | 'school' | 'transport' | 'emergency';
  label: string;
  alertCount?: number;
}

export function TargetGroupIcon({ type, label, alertCount = 0 }: TargetGroupIconProps) {
  const icons = {
    family: Users,
    school: School,
    transport: Plane,
    emergency: Siren,
  };

  const Icon = icons[type];

  return (
    <div className="flex flex-col items-center gap-2 relative">
      <div className="flex items-center justify-center rounded-full bg-purple-100 p-4 transition-all hover:bg-purple-200">
        <Icon size={32} className="text-purple-700" />
        {alertCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
            {alertCount}
          </span>
        )}
      </div>
      <p className="text-xs text-center max-w-[100px] text-gray-700 font-medium">{label}</p>
    </div>
  );
}
