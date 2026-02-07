import { DataSourceIcon } from './DataSourceIcon';
import { FlowBox } from './FlowBox';
import { ArrowDown } from 'lucide-react';

export function SystemFlowDiagram({ onSourceClick }: { onSourceClick: (type: any) => void }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">System Architecture</h2>

      {/* Data Sources */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Data Sources</h3>
        <div className="flex gap-6 flex-wrap">
          <DataSourceIcon type="weather" label="Weather Data" onClick={() => onSourceClick('weather')} />
          <DataSourceIcon type="seismic" label="Seismic Sensors" onClick={() => onSourceClick('seismic')} />
          <DataSourceIcon type="hydro" label="Hydrological Data" onClick={() => onSourceClick('hydro')} />
          <DataSourceIcon type="health" label="Health Systems" onClick={() => onSourceClick('health')} />
          <DataSourceIcon type="news" label="News Feeds" onClick={() => onSourceClick('news')} />
          <DataSourceIcon type="airplane" label="OpenSky API" onClick={() => onSourceClick('airplane')} />
        </div>
      </div>

      {/* Arrow */}
      <div className="flex justify-center my-4">
        <ArrowDown className="text-gray-400" size={32} />
      </div>

      {/* Data Ingestion */}
      <FlowBox
        label="DATA INGESTION&#10;Real-time & Historical Data"
        color="orange"
        className="mb-4"
      />

      {/* Arrow */}
      <div className="flex justify-center my-4">
        <ArrowDown className="text-gray-400" size={32} />
      </div>

      {/* Data Lake */}
      <FlowBox
        label="DATA LAKE / DATABASE&#10;Unified Data Storage"
        color="blue"
        className="mb-4"
      />

      {/* Arrow */}
      <div className="flex justify-center my-4">
        <ArrowDown className="text-gray-400" size={32} />
      </div>

      {/* Prediction Model */}
      <FlowBox
        label="PREDICTION MODEL&#10;Event Risk Analysis"
        color="blue"
        className="mb-6"
      />
    </div>
  );
}
