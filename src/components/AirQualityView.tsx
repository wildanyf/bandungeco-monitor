import React, { useState } from 'react';
import { LocationData, AirTrendPoint } from '../types';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart, 
  Bar,
  Cell,
  Legend
} from 'recharts';
import { 
  Wind, 
  Activity, 
  Users, 
  Trees, 
  ShieldAlert, 
  CheckCircle, 
  Info,
  ChevronRight,
  TrendingDown,
  AlertTriangle
} from 'lucide-react';

interface AirQualityViewProps {
  locations: LocationData[];
  trends: {
    hourlyAirTrends: AirTrendPoint[];
    weeklyAirTrends: AirTrendPoint[];
  };
}

export const AirQualityView: React.FC<AirQualityViewProps> = ({ locations, trends }) => {
  const [selectedLocId, setSelectedLocId] = useState<string>('bandung');
  const [airTimeline, setAirTimeline] = useState<'hourly' | 'weekly'>('weekly');

  const selectedLoc = locations.find(l => l.id === selectedLocId) || locations[0];

  const getAQIProperties = (aqi: number) => {
    if (aqi <= 50) return {
      bg: 'bg-emerald-50 border-emerald-100 text-emerald-800',
      tagBg: 'bg-emerald-500 text-white',
      badge: 'bg-emerald-100 text-emerald-700',
      border: 'border-emerald-200',
      label: 'Good',
      description: 'Air quality is considered satisfactory, and air pollution poses little or no risk.',
      recommendation: 'Perfect day for outdoor sports, hiking, and opening home ventilation systems. Enjoy the clean breezy air!',
      avatar: '😊'
    };
    if (aqi <= 100) return {
      bg: 'bg-yellow-50 border-yellow-105 text-yellow-800',
      tagBg: 'bg-amber-500 text-white',
      badge: 'bg-amber-100 text-amber-700',
      border: 'border-amber-200',
      label: 'Moderate',
      description: 'Air quality is acceptable; however, some pollutants may pose moderate health risks for highly sensitive individual particles.',
      recommendation: 'People with respiratory allergies should consider reducing strenuous outdoor exercise. Keep windows closed during rush hour.',
      avatar: '😐'
    };
    if (aqi <= 150) return {
      bg: 'bg-orange-50 border-orange-100 text-orange-800',
      tagBg: 'bg-orange-500 text-white',
      badge: 'bg-orange-100 text-orange-700',
      border: 'border-orange-200',
      label: 'Unhealthy for Sensitive Groups',
      description: 'Members of sensitive groups (children, elderly, asthma patients) may experience health complications.',
      recommendation: 'Sensitive groups should wear masks outside, avoid high-traffic roads, and run ambient indoor air purifiers.',
      avatar: '😷'
    };
    return {
      bg: 'bg-red-50 border-red-100 text-red-800',
      tagBg: 'bg-red-500 text-white',
      badge: 'bg-red-100 text-red-700',
      border: 'border-red-200',
      label: 'Very Unhealthy',
      description: 'Health alert: everyone may begin to experience adverse clinical effects. Significant respiratory constraints.',
      recommendation: 'Avoid outdoor exercise altogether. Limit outdoor exposure. Wear filtering facepieces (e.g. N95) outdoors.',
      avatar: '🚨'
    };
  };

  const aqiInfo = getAQIProperties(selectedLoc.aqi);

  const currentTrendData = airTimeline === 'hourly' ? trends.hourlyAirTrends : trends.weeklyAirTrends;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-950 flex items-center gap-2">
            <Wind className="w-8 h-8 text-[#2E7D32]" />
            Air Quality Monitoring Station
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Real-time Ambient Air Quality Index (AQI) values and PM2.5/PM10 fine particulate concentration telemeters.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
          <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
          <span>Index Standard: EPA US Standard</span>
        </div>
      </div>

      {/* Main Focus Dashboard Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Interactive Selected Location Card (Left Column) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-50 pb-4">
              <div>
                <h3 className="text-xl font-display font-bold text-slate-900">{selectedLoc.name}</h3>
                <p className="text-slate-400 text-xs">Last updated at {selectedLoc.updatedAt}</p>
              </div>
              <span className="text-2xl">{aqiInfo.avatar}</span>
            </div>

            {/* Premium Giant Circle Meter */}
            <div className="flex flex-col items-center justify-center py-4">
              <div className="relative flex items-center justify-center w-40 h-40 rounded-full border-8 border-slate-50 shadow-inner">
                {/* Dynamically colored arc or ring accent */}
                <div className={`absolute inset-0 rounded-full border-4 border-dashed animate-[spin_20s_linear_infinite] opacity-30 ${selectedLoc.aqi <= 50 ? 'border-emerald-500' : selectedLoc.aqi <= 100 ? 'border-amber-500' : 'border-orange-500'}`}></div>
                <div className="text-center">
                  <span className="text-5xl font-black font-display text-slate-900">{selectedLoc.aqi}</span>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Air Index</p>
                </div>
              </div>

              <div className="mt-6 text-center space-y-2">
                <span className={`inline-block px-3.5 py-1 text-xs font-bold rounded-full ${aqiInfo.tagBg}`}>
                  {aqiInfo.label}
                </span>
                <p className="text-slate-600 text-xs max-w-sm px-4">
                  {aqiInfo.description}
                </p>
              </div>
            </div>

            {/* PM Breakdown bar counters */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
              <div className="p-3 bg-slate-50 rounded-xl text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Fine PM2.5</span>
                <p className="text-lg font-bold text-slate-700 mt-0.5">{selectedLoc.pm25} <span className="text-xs font-normal text-slate-400">µg/m³</span></p>
                <div className="w-full bg-slate-200 h-1 rounded-full mt-2 overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: `${Math.min(100, (selectedLoc.pm25 / 35) * 100)}%` }}></div>
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Coarse PM10</span>
                <p className="text-lg font-bold text-slate-700 mt-0.5">{selectedLoc.pm10} <span className="text-xs font-normal text-slate-400">µg/m³</span></p>
                <div className="w-full bg-slate-200 h-1 rounded-full mt-2 overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: `${Math.min(100, (selectedLoc.pm10 / 50) * 100)}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Health and safety advisory box */}
          <div className={`p-6 rounded-2xl border ${aqiInfo.bg} ${aqiInfo.border} shadow-sm space-y-3`}>
            <div className="flex items-center gap-2 font-display font-bold text-slate-900 text-sm">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              Sensor Health Advisory
            </div>
            <p className="text-xs leading-relaxed">
              {aqiInfo.recommendation}
            </p>
            <div className="flex items-center gap-2 pt-2 text-[10px] font-mono opacity-85 uppercase font-bold">
              <Trees className="w-4 h-4" />
              Trees planting initiatives lower particulate indexes by up to 22%.
            </div>
          </div>
        </div>

        {/* Monitoring Trends and Plots (Right Column) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Chart Board */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h4 className="text-base font-bold text-slate-900">AQI pollution cycle</h4>
                <p className="text-xs text-slate-500">Track air quality spikes across recent timelines</p>
              </div>
              <div className="inline-flex rounded-lg bg-slate-100 p-1 text-[11px] font-semibold">
                <button
                  onClick={() => setAirTimeline('hourly')}
                  className={`px-3 py-1.5 rounded-md transition duration-150 cursor-pointer ${airTimeline === 'hourly' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  Hourly Spikes
                </button>
                <button
                  onClick={() => setAirTimeline('weekly')}
                  className={`px-3 py-1.5 rounded-md transition duration-150 cursor-pointer ${airTimeline === 'weekly' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  7-Day Trend
                </button>
              </div>
            </div>

            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={currentTrendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#FFF', borderRadius: '12px', border: '1px solid #E2E8F0' }} />
                  <Line type="monotone" dataKey="aqi" name="AQI Level" stroke="#2E7D32" strokeWidth={3} dot={{ fill: '#2E7D32', strokeWidth: 1 }} />
                  <Line type="monotone" dataKey="pm25" name="PM 2.5 µg" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="3 3" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="grid grid-cols-3 gap-2 text-center text-xs text-slate-500 bg-slate-50 p-3.5 rounded-xl border border-slate-100/50">
              <div>
                <p className="font-semibold text-slate-850">Peak Index value</p>
                <span className="text-sm font-bold text-amber-600 font-mono">{Math.max(...currentTrendData.map(t=>t.aqi))}</span>
              </div>
              <div className="border-x border-slate-200">
                <p className="font-semibold text-slate-850">Average AQI</p>
                <span className="text-sm font-bold text-emerald-600 font-mono">
                  {(currentTrendData.reduce((acc, curr) => acc + curr.aqi, 0) / currentTrendData.length).toFixed(0)}
                </span>
              </div>
              <div>
                <p className="font-semibold text-slate-850">Trend outcome</p>
                <span className="text-sm font-bold text-sky-600 flex items-center justify-center gap-0.5">
                  <TrendingDown className="w-3.5 h-3.5" /> Stability
                </span>
              </div>
            </div>
          </div>

          {/* Regional Pollutants bar comparisons */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
            <h4 className="text-sm font-bold text-slate-900 uppercase font-mono text-slate-400 mb-4 tracking-wider">
              PM Concentrations across Stations
            </h4>
            <div className="h-[180px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={locations}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#FFF', borderRadius: '12px', border: '1px solid #E2E8F0' }} />
                  <Legend fontSize={10} verticalAlign="top" iconSize={8} />
                  <Bar dataKey="pm25" name="PM2.5 Level" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="pm10" name="PM10 Level" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Region Monitoring Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-xl font-display font-bold text-slate-900">Station Metric Registry</h3>
          <p className="text-xs text-slate-400 mt-1">Official readings registered across key sub-districts and smart receptors.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                <th className="py-4 px-6">Location Station</th>
                <th className="py-4 px-4 text-center">AQI Level</th>
                <th className="py-4 px-4 text-center">PM2.5 (µg/m³)</th>
                <th className="py-4 px-4 text-center font-mono">PM10 (µg/m³)</th>
                <th className="py-4 px-4 text-center">Health Status</th>
                <th className="py-4 px-6 text-right">Interactive Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {locations.map((loc) => {
                const aqiProps = getAQIProperties(loc.aqi);
                const isSelected = loc.id === selectedLocId;

                return (
                  <tr 
                    key={loc.id} 
                    className={`hover:bg-slate-50/70 transition cursor-pointer ${isSelected ? 'bg-emerald-50/20' : ''}`}
                    onClick={() => setSelectedLocId(loc.id)}
                  >
                    <td className="py-4 px-6 font-semibold text-slate-800">
                      <div className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${isSelected ? 'bg-emerald-600 animate-pulse' : 'bg-slate-300'}`}></span>
                        {loc.name}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center font-mono font-bold text-slate-900">{loc.aqi}</td>
                    <td className="py-4 px-4 text-center font-mono text-slate-600">{loc.pm25}</td>
                    <td className="py-4 px-4 text-center font-mono text-slate-600">{loc.pm10}</td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full ${aqiProps.badge}`}>
                        {aqiProps.label}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedLocId(loc.id);
                        }}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition ${isSelected ? 'bg-emerald-100/50 text-[#2E7D32] border-emerald-200' : 'text-slate-500 bg-slate-50 border-slate-200 hover:bg-slate-100'}`}
                      >
                        Inspect Node
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dynamic AQI categories guide definition */}
      <div className="space-y-4">
        <h3 className="text-lg font-display font-bold text-slate-950 flex items-center gap-1.5">
          <Info className="w-5 h-5 text-slate-400" />
          Air Quality Classification Guide
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-5 rounded-2xl border-l-4 border-emerald-500 border-slate-150 shadow-sm">
            <span className="text-xs font-bold uppercase font-mono text-emerald-600">0 - 50</span>
            <h4 className="font-display font-semibold text-slate-900 mt-1">Good (Sutera)</h4>
            <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
              Air quality is completely harmless and atmospheric risks are minimal. No protective measures required.
            </p>
          </div>
          <div className="bg-white p-5 rounded-2xl border-l-4 border-amber-500 border-slate-150 shadow-sm">
            <span className="text-xs font-bold uppercase font-mono text-amber-600">51 - 100</span>
            <h4 className="font-display font-semibold text-slate-900 mt-1">Moderate (Sedang)</h4>
            <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
              Acceptable quality. Individuals with severe allergies or compromised lungs should limit running adjacent to toll corridors.
            </p>
          </div>
          <div className="bg-white p-5 rounded-2xl border-l-4 border-orange-500 border-slate-150 shadow-sm">
            <span className="text-xs font-bold uppercase font-mono text-orange-600">101 - 150</span>
            <h4 className="font-display font-semibold text-slate-900 mt-1">Unhealthy (Berbahaya)</h4>
            <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
              Sensitive age groups should reduce prolonged physical efforts outdoors. Face masks are recommended.
            </p>
          </div>
          <div className="bg-white p-5 rounded-2xl border-l-4 border-red-500 border-slate-150 shadow-sm">
            <span className="text-xs font-bold uppercase font-mono text-red-600">151 - 200+</span>
            <h4 className="font-display font-semibold text-slate-900 mt-1">Very Unhealthy</h4>
            <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
              Severe particulates risk. Standard residents will notice fatigue during moderate exertion. Mask up immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
