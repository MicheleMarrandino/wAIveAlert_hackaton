import { motion } from 'motion/react';
import { Activity } from 'lucide-react';
import { useEffect, useState } from 'react';

interface DataPoint {
  id: string;
  source: string;
  timestamp: string;
  status: 'normal' | 'alert' | 'critical';
}

export function LiveDataFeed() {
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([
    { id: '1', source: 'Weather Station #42', timestamp: '2 seconds ago', status: 'normal' },
    { id: '2', source: 'Seismic Sensor #18', timestamp: '5 seconds ago', status: 'alert' },
    { id: '3', source: 'OpenSky API', timestamp: '8 seconds ago', status: 'normal' },
    { id: '4', source: 'Flood Monitor #7', timestamp: '12 seconds ago', status: 'critical' },
  ]);

  useEffect(() => {
    const fetchLiveData = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/live-data');
        const data = await response.json();

        const newPoint: DataPoint = {
          id: Date.now().toString(),
          source: data.active_sources[Math.floor(Math.random() * data.active_sources.length)],
          timestamp: 'Just now',
          status: data.flights_count > 0 ? 'normal' : 'alert',
        };

        setDataPoints(prev => [newPoint, ...prev].slice(0, 8));
      } catch (error) {
        console.error("Error fetching live data feed:", error);
      }
    };

    const interval = setInterval(fetchLiveData, 30000); // 30s instead of 5s
    return () => clearInterval(interval);
  }, []);

  const statusColors = {
    normal: 'bg-green-100 text-green-800',
    alert: 'bg-yellow-100 text-yellow-800',
    critical: 'bg-red-100 text-red-800',
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="text-blue-600 animate-pulse" size={24} />
        <h3 className="text-lg font-semibold text-gray-800">Live Data Feed</h3>
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        {dataPoints.map((point, index) => (
          <motion.div
            key={point.id}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-800">{point.source}</p>
              <p className="text-xs text-gray-500">{point.timestamp}</p>
            </div>
            <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColors[point.status]}`}>
              {point.status.toUpperCase()}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
