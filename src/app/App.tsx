import { useState, useEffect } from 'react';
import { SystemFlowDiagram } from './components/SystemFlowDiagram';
import { PredictionCard } from './components/PredictionCard';
import { TargetGroupIcon } from './components/TargetGroupIcon';
import { AlertPanel } from './components/AlertNotification';
import { LiveDataFeed } from './components/LiveDataFeed';
import { FlowBox } from './components/FlowBox';
import { TrendChart } from './components/TrendChart';
import { Bell, Shield, TrendingUp } from 'lucide-react';

interface Alert {
  id: string;
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'critical' | 'success';
}

export default function App() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [targetAlerts, setTargetAlerts] = useState({
    family: 2,
    school: 1,
    transport: 3,
    emergency: 0,
  });
  const [predictions, setPredictions] = useState<any[]>([]);
  const [liveData, setLiveData] = useState<any>(null);
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [trendData, setTrendData] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [alertsRes, predRes, liveRes] = await Promise.all([
          fetch('http://localhost:8000/api/alerts'),
          fetch('http://localhost:8000/api/predictions'),
          fetch('http://localhost:8000/api/live-data')
        ]);

        const alertsData = await alertsRes.json();
        const predData = await predRes.json();
        const liveData = await liveRes.json();

        setAlerts(alertsData);
        setPredictions(predData);
        setLiveData(liveData);
      } catch (error) {
        console.error("Error fetching from wAIve Alert backend:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 30000); // 30s instead of 10s
    return () => clearInterval(interval);
  }, []);

  const dismissAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const handleSourceClick = async (type: string) => {
    setSelectedSource(type);
    try {
      const res = await fetch(`http://localhost:8000/api/trends/${type}`);
      const data = await res.json();
      setTrendData(data.data);
    } catch (e) {
      console.error("Trend fetch error:", e);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50">
      {/* Alert Notifications */}
      <AlertPanel alerts={alerts} onDismiss={dismissAlert} />

      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-6 px-8 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Shield size={40} className="text-blue-400" />
            <h1 className="text-3xl font-bold tracking-tight">wAIve Alert</h1>
          </div>
          <p className="text-blue-200 ml-14 font-medium italic">Powered by Copernicus, EarthKit & OpenSky AI</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8 space-y-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-3 rounded-lg">
                <TrendingUp className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">247</p>
                <p className="text-sm text-gray-600">Active Data Sources</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-orange-100 p-3 rounded-lg">
                <Shield className="text-orange-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">12</p>
                <p className="text-sm text-gray-600">Active Predictions</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Bell className="text-purple-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">8,542</p>
                <p className="text-sm text-gray-600">People Notified Today</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* System Flow */}
          <SystemFlowDiagram onSourceClick={handleSourceClick} />

          {/* Live Feed */}
          <LiveDataFeed />
        </div>

        {selectedSource && (
          <TrendChart
            sourceType={selectedSource}
            data={trendData}
            onClose={() => setSelectedSource(null)}
          />
        )}

        {/* Prediction Models */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Active Prediction Models</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {predictions.length > 0 ? (
              predictions.map((pred) => (
                <PredictionCard
                  key={pred.id}
                  title={pred.title}
                  subtitle={pred.subtitle}
                  riskLevel={pred.riskLevel}
                  value={pred.value}
                  trend={pred.trend}
                />
              ))
            ) : (
              <p className="text-gray-400 italic">Connecting to wAIve Alert AI engines...</p>
            )}
          </div>
        </div>

        {/* Target Groups & Alert System */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Target Groups */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Target Groups</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <TargetGroupIcon
                type="family"
                label="Vulnerable Individuals"
                alertCount={targetAlerts.family}
              />
              <TargetGroupIcon
                type="school"
                label="Families & Schools"
                alertCount={targetAlerts.school}
              />
              <TargetGroupIcon
                type="transport"
                label="Travelers / Pilots"
                alertCount={targetAlerts.transport}
              />
              <TargetGroupIcon
                type="emergency"
                label="Emergency Services"
                alertCount={targetAlerts.emergency}
              />
            </div>
          </div>

          {/* Intelligent Agent */}
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-8 text-white">
            <h2 className="text-xl font-bold mb-4">Intelligent Agents / LLM</h2>
            <div className="space-y-3 text-sm">
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <p className="font-semibold mb-1">Personalized Alerts</p>
                <p className="text-xs opacity-90">Context-aware recommendations</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <p className="font-semibold mb-1">User Targeting</p>
                <p className="text-xs opacity-90">At-risk population profiles</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <p className="font-semibold mb-1">Multi-Channel Alerts</p>
                <p className="text-xs opacity-90">SMS · Mobile · Email · Voice</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-6 px-8 mt-12">
        <div className="max-w-7xl mx-auto text-center text-sm">
          <p>© 2026 Early Warning System • Real-time monitoring and protection</p>
          <p className="text-gray-500 mt-2">Data updated every 3 seconds • AI-powered predictions</p>
        </div>
      </footer>
    </div>
  );
}
