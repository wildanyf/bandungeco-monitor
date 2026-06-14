import React, { useState } from 'react';
import { LocationData, ClimateTrendPoint } from '../types';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { 
  CloudSun, 
  Thermometer, 
  Droplets, 
  CloudRain, 
  Gauge, 
  TrendingUp, 
  Sparkles, 
  MapPin, 
  CalendarClock
} from 'lucide-react';

interface ClimateViewProps {
  locations: LocationData[];
  trends: {
    dailyClimateTrends: ClimateTrendPoint[];
    weeklyClimateTrends: ClimateTrendPoint[];
    monthlyClimateTrends: ClimateTrendPoint[];
  };
}

export const ClimateView: React.FC<ClimateViewProps> = ({ locations, trends }) => {
  const [activeTrend, setActiveTrend] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [selectedStation, setSelectedStation] = useState<string>('bandung');

  const currentStation = locations.find(l => l.id === selectedStation) || locations[0];

  const getTrendData = () => {
    switch(activeTrend) {
      case 'daily': return trends.dailyClimateTrends;
      case 'monthly': return trends.monthlyClimateTrends;
      case 'weekly':
      default:
        return trends.weeklyClimateTrends;
    }
  };

  const trendData = getTrendData();

  // Climate observations text
  const getClimateInsight = () => {
    const avgTemp = (trendData.reduce((acc, curr) => acc + curr.temperature, 0) / trendData.length).toFixed(1);
    const totalRain = trendData.reduce((acc, curr) => acc + curr.rainfall, 0).toFixed(1);
    
    if (activeTrend === 'weekly') {
      return `Over the past week, Greater Bandung's monitoring network registered an average temperature of ${avgTemp}°C. Cumulative rainfall was measured at ${totalRain} mm. High-altitude microclimates like Lembang contribute to a lower overall temperature average compared to the urban Bandung Core.`;
    } else if (activeTrend === 'daily') {
      return `Today's temperature reached its peak in the early afternoon, measuring up to ${Math.max(...trendData.map(t=>t.temperature))}°C, followed by cooling winds and a humidity increase towards the evening. Ambient atmospheric pressure has stabilized around 1011-1013 hPa.`;
    } else {
      return `Monthly climate analytics indicators confirm substantial monsoon cycle precipitation in prior months, reaching totals of ${totalRain} mm within this interval. Average temperature anomalies are up 0.8°C compared to 10-year historically recorded baselines in the Bandung Basin.`;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-950 flex items-center gap-2">
            <CloudSun className="w-8 h-8 text-[#2E7D32]" />
            Climate Monitoring Station
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Real-time telemetry and historic trends from climate sensors stationed in Bandung Raya.
          </p>
        </div>

        {/* Station Select Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold uppercase text-slate-400 font-mono">Sensory node:</label>
          <select 
            value={selectedStation} 
            onChange={(e) => setSelectedStation(e.target.value)}
            className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium px-4 py-2.5 rounded-xl text-sm transition"
          >
            {locations.map(loc => (
              <option key={loc.id} value={loc.id}>{loc.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Primary Climate Telemetry Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Dynamic Temp Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-50/50 rounded-full blur-2xl -mr-6 -mt-6"></div>
          <div className="flex justify-between items-center text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase font-mono">Station Temperature</span>
            <Thermometer className="w-5 h-5 text-rose-500" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold font-display text-slate-800">{currentStation.temperature}</span>
            <span className="text-lg font-medium text-slate-500">°C</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 border-t border-slate-50 pt-2.5">
            <span>Latitude: {currentStation.latitude}</span>
            <span>Elevation-Aware</span>
          </div>
        </div>

        {/* Humidity Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-sky-50/50 rounded-full blur-2xl -mr-6 -mt-6"></div>
          <div className="flex justify-between items-center text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase font-mono">Sensory Relative Humidity</span>
            <Droplets className="w-5 h-5 text-sky-500" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold font-display text-slate-800">{currentStation.humidity}</span>
            <span className="text-lg font-medium text-slate-500">%</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 border-t border-slate-50 pt-2.5">
            <span>Dew Point Factor: Normal</span>
            <span>Moisture Sensor</span>
          </div>
        </div>

        {/* Precipitation Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50/50 rounded-full blur-2xl -mr-6 -mt-6"></div>
          <div className="flex justify-between items-center text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase font-mono">Accumulated Rainfall</span>
            <CloudRain className="w-5 h-5 text-blue-500" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold font-display text-slate-800">{currentStation.rainfall}</span>
            <span className="text-lg font-medium text-slate-500">mm</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 border-t border-slate-50 pt-2.5">
            <span>Water level displacement</span>
            <span>Pluviometer</span>
          </div>
        </div>

        {/* Pressure Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50/50 rounded-full blur-2xl -mr-6 -mt-6"></div>
          <div className="flex justify-between items-center text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase font-mono">Atmospheric Pressure</span>
            <Gauge className="w-5 h-5 text-indigo-500" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold font-display text-slate-800">{currentStation.pressure}</span>
            <span className="text-sm font-semibold text-slate-500">hPa</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 border-t border-slate-50 pt-2.5">
            <span>Station wind: {currentStation.windSpeed} km/h</span>
            <span>Barometer</span>
          </div>
        </div>
      </div>

      {/* Trend Charts Section */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 lg:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-50">
          <div>
            <h3 className="text-xl font-display font-bold text-slate-900">Atmospheric Trend Analysis</h3>
            <p className="text-slate-500 text-xs mt-0.5">Explore historic values across daily, weekly or seasonal timelines.</p>
          </div>

          {/* Timeframe selector */}
          <div className="inline-flex rounded-xl bg-slate-100 p-1 self-start">
            <button
              onClick={() => setActiveTrend('daily')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition duration-150 cursor-pointer ${activeTrend === 'daily' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Daily (Hourly Today)
            </button>
            <button
              onClick={() => setActiveTrend('weekly')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition duration-150 cursor-pointer ${activeTrend === 'weekly' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Weekly Trend
            </button>
            <button
              onClick={() => setActiveTrend('monthly')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition duration-150 cursor-pointer ${activeTrend === 'monthly' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Monthly Cycle
            </button>
          </div>
        </div>

        {/* Temperature & Humidity dual lines chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100/50">
              <h4 className="text-sm font-semibold uppercase font-mono text-slate-500 mb-4 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-[#2E7D32]" />
                Temperature and Humidity Progression
              </h4>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="humGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} tickLine={false} />
                    <YAxis yAxisId="left" stroke="#ef4444" fontSize={11} tickLine={false} label={{ value: 'Temp (°C)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#64748B', fontSize: 10 } }} />
                    <YAxis yAxisId="right" orientation="right" stroke="#3b82f6" fontSize={11} tickLine={false} label={{ value: 'Humidity (%)', angle: 90, position: 'insideRight', style: { textAnchor: 'middle', fill: '#64748B', fontSize: 10 } }} />
                    <Tooltip contentStyle={{ background: '#FFF', borderRadius: '12px', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rbg(0,0,0,0.05)' }} />
                    <Legend verticalAlign="top" height={36} iconType="circle" />
                    <Area yAxisId="left" type="monotone" dataKey="temperature" name="Temperature (°C)" stroke="#ef4444" strokeWidth={2.5} fillOpacity={1} fill="url(#tempGradient)" />
                    <Area yAxisId="right" type="monotone" dataKey="humidity" name="Moisture (%)" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#humGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Precipitation chart */}
            <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100/50">
              <h4 className="text-sm font-semibold uppercase font-mono text-slate-500 mb-4 flex items-center gap-1.5">
                <CloudRain className="w-4 h-4 text-blue-500" />
                Rainfall Precipitation Index (mm)
              </h4>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#475569" fontSize={11} tickLine={false} />
                    <Tooltip cursor={{ fill: 'rgba(99,102,241,0.04)' }} contentStyle={{ background: '#FFF', borderRadius: '12px', border: '1px solid #E2E8F0' }} />
                    <Bar dataKey="rainfall" name="Rainfall total" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={28} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Climate Insights Side Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-emerald-50/50 rounded-2xl border border-emerald-100 p-6">
              <div className="flex items-center gap-2 text-[#2E7D32] mb-3">
                <Sparkles className="w-5 h-5 shrink-0" />
                <h4 className="text-sm font-semibold font-display">Climatology Insights</h4>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                {getClimateInsight()}
              </p>
              <div className="mt-4 p-4 bg-white/80 border border-emerald-100/55 rounded-xl text-xs text-emerald-800 leading-relaxed">
                <strong>Anomalous Behavior:</strong> High humidity coupled with temperature surges trigger regional convective rainfall across the southern highland coordinates.
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
              <h4 className="text-sm font-semibold uppercase font-mono text-slate-500 flex items-center gap-1">
                <CalendarClock className="w-4 h-4 text-slate-400" />
                Bandung Raya Stations Overview
              </h4>
              <div className="divide-y divide-slate-100 text-xs">
                {locations.slice(0, 4).map(loc => (
                  <div key={loc.id} className="py-2.5 flex justify-between items-center">
                    <span className="font-semibold text-slate-700 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {loc.name}
                    </span>
                    <span className="font-mono bg-slate-50 px-2 py-0.5 rounded text-slate-600">
                      {loc.temperature}°C | {loc.humidity}% RH
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
