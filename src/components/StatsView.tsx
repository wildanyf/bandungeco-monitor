import React, { useState } from 'react';
import { LocationData } from '../types';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Legend,
  ComposedChart,
  Area
} from 'recharts';
import { 
  Building2, 
  TrendingUp, 
  Calendar, 
  Users, 
  ChevronRight, 
  FileSpreadsheet, 
  Filter, 
  Activity, 
  Trees, 
  Download,
  Database
} from 'lucide-react';

interface StatsViewProps {
  locations: LocationData[];
}

export const StatsView: React.FC<StatsViewProps> = ({ locations }) => {
  const [selectedSector, setSelectedSector] = useState<string>('All Sectors');
  const [selectedYear, setSelectedYear] = useState<string>('2026 (YTD)');

  // Calculate general smart metrics
  const avgAqi = Math.round(locations.reduce((acc, curr) => acc + curr.aqi, 0) / locations.length);
  const avgTemp = (locations.reduce((acc, curr) => acc + curr.temperature, 0) / locations.length).toFixed(1);
  const totalRainfallThisMonth = (locations.reduce((acc, curr) => acc + curr.rainfall, 0) * 14.5).toFixed(1); // Simulated monthly cumulative rainfall index
  const totalActivities = 142;
  const registeredCommunitiesCount = 18;

  // Pollutant contributors (Pie chart data)
  const pollutionSources = [
    { name: 'Vehicle Emissions', value: 48, color: '#10B981' }, // emerald
    { name: 'Industrial Plants', value: 28, color: '#F59E0B' }, // amber
    { name: 'Waste Burning', value: 14, color: '#EF4444' }, // red
    { name: 'Construction Dust', value: 10, color: '#3B82F6' }, // blue
  ];

  // 10-year average temperature raise in Bandung Raya (Simulating climate change)
  const decadeTempTrends = [
    { year: '2016', avgTemperature: 23.4, aqiAverage: 41 },
    { year: '2017', avgTemperature: 23.6, aqiAverage: 45 },
    { year: '2018', avgTemperature: 23.8, aqiAverage: 44 },
    { year: '2019', avgTemperature: 24.1, aqiAverage: 52 },
    { year: '2020', avgTemperature: 23.9, aqiAverage: 48 },
    { year: '2021', avgTemperature: 24.2, aqiAverage: 51 },
    { year: '2022', avgTemperature: 24.5, aqiAverage: 55 },
    { year: '2023', avgTemperature: 24.8, aqiAverage: 59 },
    { year: '2024', avgTemperature: 25.1, aqiAverage: 58 },
    { year: '2025', avgTemperature: 25.4, aqiAverage: 54 },
    { year: '2026', avgTemperature: 25.5, aqiAverage: 49 },
  ];

  // Monthly average rainfall vs evaporation indexes (ComposedChart data)
  const monthlyWaterBalance = [
    { month: 'Jan', precipitation: 290, temperature: 23.5 },
    { month: 'Feb', precipitation: 260, temperature: 23.8 },
    { month: 'Mar', precipitation: 240, temperature: 24.1 },
    { month: 'Apr', precipitation: 195, temperature: 24.5 },
    { month: 'May', precipitation: 130, temperature: 25.2 },
    { month: 'Jun', precipitation: 95, temperature: 25.4 },
    { month: 'Jul', precipitation: 65, temperature: 25.6 },
    { month: 'Aug', precipitation: 55, temperature: 25.9 },
    { month: 'Sep', precipitation: 80, temperature: 25.8 },
    { month: 'Oct', precipitation: 160, temperature: 25.1 },
    { month: 'Nov', precipitation: 245, temperature: 24.4 },
    { month: 'Dec', precipitation: 280, temperature: 23.8 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header resembling Looker Studio Control panel */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-950 flex items-center gap-2">
            <Database className="w-8 h-8 text-[#2E7D32]" />
            Environmental Analytics Dashboard
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Standard analytical view summarizing historical logs and climate change trends.
          </p>
        </div>

        {/* Filters Panel */}
        <div className="flex flex-wrap items-center gap-4 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 font-mono">
            <Filter className="w-4 h-4 text-slate-350" />
            CONTROLS:
          </div>

          <div className="flex items-center gap-3">
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium px-3.5 py-2 rounded-lg text-xs font-mono transition"
            >
              <option value="All Sectors">All Micro-Sectors</option>
              <option value="Urban core">Urban Core</option>
              <option value="Highland agricultural">Highlands Agricultural</option>
              <option value="Industrial corridors">Industrial Corridors</option>
            </select>

            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium px-3.5 py-2 rounded-lg text-xs font-mono transition"
            >
              <option value="2026 (YTD)">2026 (YTD)</option>
              <option value="Historical 5Y">Historical 5Y</option>
              <option value="Pre-Industrial Model">Pre-Industrial Base</option>
            </select>

            <button 
              onClick={() => alert("Environmental telemetry bundle exported as CSV.")}
              className="px-3.5 py-2 text-xs bg-[#2E7D32] hover:bg-[#2E7D32]/95 text-white rounded-lg font-semibold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {/* KPI 1 - Average AQI */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="text-slate-400 text-xs font-mono uppercase tracking-wider font-semibold">Average AQI</div>
          <div className="mt-4 flex items-baseline gap-1.5">
            <span className="text-3xl font-display font-black text-slate-900">{avgAqi}</span>
            <span className="text-xs text-slate-400">Index</span>
          </div>
          <div className="mt-4 text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-1 rounded inline-flex items-center gap-0.5 self-start">
            <TrendingUp className="w-3 h-3 text-emerald-500" /> Stable (EPA-Compliant)
          </div>
        </div>

        {/* KPI 2 - Average Temperature */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="text-slate-400 text-xs font-mono uppercase tracking-wider font-semibold">Yearly Temperature Avg</div>
          <div className="mt-4 flex items-baseline gap-1.5">
            <span className="text-3xl font-display font-black text-slate-900">{avgTemp}</span>
            <span className="text-xs text-slate-400">°C</span>
          </div>
          <div className="mt-4 text-[10px] text-rose-600 font-semibold bg-rose-50 px-2 py-1 rounded inline-flex items-center gap-0.5 self-start">
            <TrendingUp className="w-3 h-3 text-rose-500" /> +0.8°C Climate anomaly
          </div>
        </div>

        {/* KPI 3 - Monthly Rainfall */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="text-slate-400 text-xs font-mono uppercase tracking-wider font-semibold">Est. Monthly Rainfall</div>
          <div className="mt-4 flex items-baseline gap-1.5">
            <span className="text-3xl font-display font-black text-slate-900">{totalRainfallThisMonth}</span>
            <span className="text-xs text-slate-400">mm</span>
          </div>
          <div className="mt-4 text-[10px] text-sky-600 font-semibold bg-sky-50 px-2 py-1 rounded inline-flex items-center gap-0.5 self-start">
            Normal Monsoon Index
          </div>
        </div>

        {/* KPI 4 - Total Environmental Activities */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="text-slate-400 text-xs font-mono uppercase tracking-wider font-semibold">Total Campaigns Logged</div>
          <div className="mt-4 flex items-baseline gap-1.5">
            <span className="text-3xl font-display font-black text-slate-900">{totalActivities}</span>
            <span className="text-xs text-slate-400">Actions</span>
          </div>
          <div className="mt-4 text-[10px] text-amber-600 font-semibold bg-amber-50 px-2 py-1 rounded inline-flex items-center gap-0.5 self-start animate-pulse">
            <Trees className="w-3 h-3" /> Active citizen footprint
          </div>
        </div>

        {/* KPI 5 - Total Registered Communities */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="text-slate-400 text-xs font-mono uppercase tracking-wider font-semibold">Registered Civil Units</div>
          <div className="mt-4 flex items-baseline gap-1.5">
            <span className="text-3xl font-display font-black text-slate-900">{registeredCommunitiesCount}</span>
            <span className="text-xs text-slate-400">Societies</span>
          </div>
          <div className="mt-4 text-[10px] text-indigo-600 font-semibold bg-indigo-50 px-2 py-1 rounded inline-flex items-center gap-0.5 self-start">
            <Users className="w-3 h-3 text-indigo-500" /> +2 Registered this month
          </div>
        </div>
      </div>

      {/* Main Charts Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Looker Studio Style Temperature raise long-term graph */}
        <div className="lg:col-span-8 bg-white border border-slate-100 p-6 lg:p-8 rounded-3xl shadow-sm space-y-4">
          <div>
            <h3 className="text-xl font-display font-bold text-slate-900 flex items-center gap-1.5">
              <Calendar className="w-5 h-5 text-[#2E7D32]" />
              Bandung Basin 10-Year Temperature Raise & Air Index
            </h3>
            <p className="text-xs text-slate-400">Showing the historical increase in local warming compared to industrial baseline.</p>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={decadeTempTrends}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="year" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis yAxisId="left" stroke="#EF4444" fontSize={11} tickLine={false} domain={[22, 27]} label={{ value: 'Annual Avg Temp (°C)', angle: -90, position: 'insideLeft', style: { fill: '#64748B', fontSize: 10 } }} />
                <YAxis yAxisId="right" orientation="right" stroke="#10B981" fontSize={11} tickLine={false} domain={[30, 70]} label={{ value: 'AQI Level', angle: 90, position: 'insideRight', style: { fill: '#64748B', fontSize: 10 } }} />
                <Tooltip contentStyle={{ background: '#FFF', borderRadius: '12px', border: '1px solid #E2E8F0' }} />
                <Legend verticalAlign="top" iconSize={10} />
                <Area yAxisId="left" type="monotone" dataKey="avgTemperature" name="Temperature (°C)" fill="#FEE2E2" stroke="#EF4444" strokeWidth={2.5} />
                <Line yAxisId="right" type="monotone" dataKey="aqiAverage" name="AQI index" stroke="#10B981" strokeWidth={2.5} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          
          <div className="p-4 bg-rose-50/50 border border-rose-100 rounded-xl text-xs text-rose-800 leading-relaxed">
            <strong>Scientific Assessment:</strong> The warming trend in the Greater Bandung Basin is highly influenced by urban heat islands, population shifts, and vehicular gridlock along arterial channels.
          </div>
        </div>

        {/* Pollution Sources Breakdown (Pie Chart) */}
        <div className="lg:col-span-4 bg-white border border-slate-100 p-6 lg:p-8 rounded-3xl shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-lg font-display font-bold text-slate-900 flex items-center gap-1.5">
              <Building2 className="w-5 h-5 text-amber-500" />
              Pollution Source Allocation
            </h3>
            <p className="text-xs text-slate-400">Relative source assignment based on environmental receptors.</p>
          </div>

          <div className="h-[220px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ pollutionSources }
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pollutionSources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Custom legends for Pie chart */}
          <div className="space-y-2 pt-2 border-t border-slate-55 text-xs text-slate-600">
            {pollutionSources.map((src, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded" style={{ backgroundColor: src.color }}></span>
                  {src.name}
                </span>
                <span className="font-bold text-slate-800">{src.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly climate variables water balances composite charts */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 lg:p-8 shadow-sm space-y-4">
        <div>
          <h3 className="text-xl font-display font-bold text-slate-900">Hydro-Thermal Cyclic Indicators (Normal Meteorological Year)</h3>
          <p className="text-xs text-slate-400">Understanding monthly precipitation volume shifts in relation to temperature variations.</p>
        </div>

        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyWaterBalance}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} label={{ value: 'Precipitation (mm)', angle: -90, position: 'insideLeft', style: { fill: '#64748B', fontSize: 10 } }} />
              <Tooltip contentStyle={{ background: '#FFF', borderRadius: '12px', border: '1px solid #E2E8F0' }} />
              <Legend verticalAlign="top" iconSize={10} />
              <Bar dataKey="precipitation" name="Seasonal Rain Sum (mm)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
