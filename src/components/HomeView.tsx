import React from 'react';
import { LocationData } from '../types';
import { getWeatherInfo } from '../api';
import { 
  Flame, 
  Wind, 
  Droplets, 
  CloudRain, 
  ShieldCheck, 
  ArrowRight, 
  MapPin, 
  Activity, 
  Thermometer,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Info
} from 'lucide-react';

interface HomeViewProps {
  locations: LocationData[];
  onNavigate: (hash: string) => void;
  isLive: boolean;
}

export const HomeView: React.FC<HomeViewProps> = ({ locations, onNavigate, isLive }) => {
  const primaryLoc = locations.find(l => l.id === 'bandung') || locations[0];

  const getAQIColorClasses = (aqi: number) => {
    if (aqi <= 50) return { bg: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500', text: 'Good', badge: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' };
    if (aqi <= 100) return { bg: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-500', text: 'Moderate', badge: 'bg-amber-500/10 text-amber-500 border-amber-500/20' };
    if (aqi <= 150) return { bg: 'bg-orange-50 text-orange-700 border-orange-200', dot: 'bg-orange-500', text: 'Unhealthy', badge: 'bg-orange-500/10 text-orange-500 border-orange-500/20' };
    return { bg: 'bg-red-50 text-red-700 border-red-200', dot: 'bg-red-600', text: 'Very Unhealthy', badge: 'bg-red-600/10 text-red-600 border-red-600/20' };
  };

  const currentAqiInfo = getAQIColorClasses(primaryLoc?.aqi || 45);
  const weather = getWeatherInfo(primaryLoc?.weatherCode ?? 0);

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Dynamic API Status bar */}
      <div className="flex items-center justify-between bg-white border border-slate-100 rounded-2xl px-6 py-3.5 shadow-sm">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-3 w-3">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isLive ? 'bg-emerald-400' : 'bg-amber-400'} opacity-75`}></span>
            <span className={`relative inline-flex rounded-full h-3 w-3 ${isLive ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
          </span>
          <span className="text-sm font-medium text-slate-600">
            {isLive ? 'Live Open-Meteo Environmental Network Connected' : 'Real-time data temporarily unavailable'}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <Info className="w-4 h-4 text-slate-300" />
          <span>Greater Bandung Station Coverage: 5 Districts</span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-8 lg:p-12 border border-slate-100 shadow-md">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#2E7D32]/10 text-[#2E7D32] border border-[#2E7D32]/20 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider font-display">
            <Sparkles className="w-3.5 h-3.5" />
            Empowering Smart & Resilient Cities
          </div>
          <h1 className="text-4xl lg:text-5xl font-display font-bold text-slate-900 leading-[1.125] tracking-tight">
            Monitoring Climate Change & Environmental Quality in <span className="text-[#2E7D32] relative inline-block">Bandung Raya<span className="absolute bottom-1.5 left-0 w-full h-2 bg-[#66BB6A]/20 -z-10 rounded-full"></span></span>
          </h1>
          <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
            Track climate conditions, air quality, environmental trends, and community actions through an integrated environmental dashboard. Helping citizens, scientists, and policymakers create a greener future.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => onNavigate('#air-quality')}
              className="flex items-center gap-2 bg-[#2E7D32] hover:bg-[#2E7D32]/90 text-white font-medium px-6 py-3.5 rounded-xl transition duration-200 shadow-lg shadow-emerald-950/10 cursor-pointer"
            >
              Check Local AQI
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('#community')}
              className="flex items-center gap-2 text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 font-medium px-6 py-3.5 rounded-xl transition duration-200 cursor-pointer"
            >
              Join Communities
            </button>
          </div>
        </div>

        {/* Hero Vector Illustration of Bandung Raya Green Skyline */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[380px] p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <svg viewBox="0 0 400 350" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
              {/* Sky Background */}
              <rect width="400" height="350" rx="16" fill="url(#skyGradient)" />
              
              {/* Soft Hills (Bandung Basin Landscape) */}
              <path d="M-50 280 C60 220, 140 250, 220 200 C300 155, 380 210, 450 180 L450 350 L-50 350 Z" fill="url(#hillGradientBack)" opacity="0.6" />
              <path d="M-55 310 C80 270, 160 290, 240 240 C320 190, 390 250, 455 220 L455 350 L-55 350 Z" fill="url(#hillGradientFront)" />

              {/* Data Visualizer Accents */}
              <circle cx="240" cy="110" r="45" fill="none" stroke="#66BB6A" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
              <path d="M120 180 L160 140 L200 160 L245 100 L290 130 L340 80" fill="none" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="245" cy="100" r="5" fill="#2E7D32" />
              <circle cx="340" cy="80" r="5" fill="#4FC3F7" />
              <circle cx="160" cy="140" r="4" fill="#2E7D32" />

              {/* Clean Air Wind Waves */}
              <path d="M40 70 C100 50, 150 90, 220 60 C290 30, 340 70, 370 50" fill="none" stroke="#E3F2FD" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
              <path d="M20 95 C80 75, 130 115, 200 85 C270 55, 310 95, 350 75" fill="none" stroke="#FFF" strokeWidth="2" strokeLinecap="round" opacity="0.5" />

              {/* Minimalist Bandung Icon Skyline (Gedung Sate & Modern Towers) */}
              {/* Gedung Sate structure centered-left */}
              <g transform="translate(60, 215)">
                <rect x="10" y="30" width="80" height="25" fill="#E2E8F0" rx="1" />
                <rect x="25" y="15" width="50" height="15" fill="#CBD5E1" rx="1" />
                <rect x="45" y="0" width="10" height="15" fill="#475569" />
                <polygon points="40,0 50,0 45,-12" fill="#2E7D32" /> {/* Sate Needle spire */}
                {/* Windows and pillars */}
                <rect x="18" y="35" width="6" height="12" fill="#475569" rx="1" />
                <rect x="30" y="35" width="6" height="12" fill="#475569" rx="1" />
                <rect x="42" y="35" width="6" height="12" fill="#475569" rx="1" />
                <rect x="54" y="35" width="6" height="12" fill="#475569" rx="1" />
                <rect x="66" y="35" width="6" height="12" fill="#475569" rx="1" />
                <rect x="78" y="35" width="6" height="12" fill="#475569" rx="1" />
              </g>

              {/* Trees & Green Spaces */}
              <circle cx="50" cy="290" r="14" fill="#388E3C" />
              <circle cx="38" cy="295" r="10" fill="#2E7D32" />
              <circle cx="60" cy="296" r="10" fill="#4CAF50" />
              <rect x="47" y="295" width="4" height="20" fill="#5D4037" />

              <circle cx="320" cy="275" r="18" fill="#4CAF50" />
              <circle cx="304" cy="282" r="12" fill="#388E3C" />
              <circle cx="334" cy="280" r="12" fill="#81C784" />
              <rect x="317" y="280" width="5" height="25" fill="#5D4037" />

              {/* Gradient Definitions */}
              <defs>
                <linearGradient id="skyGradient" x1="0" y1="0" x2="0" y2="350" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#E3F2FD" />
                  <stop offset="0.6" stopColor="#F5F7F6" />
                  <stop offset="1" stopColor="#FFFFFF" />
                </linearGradient>
                <linearGradient id="hillGradientBack" x1="150" y1="180" x2="150" y2="350" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#A5D6A7" />
                  <stop offset="1" stopColor="#2E7D32" />
                </linearGradient>
                <linearGradient id="hillGradientFront" x1="150" y1="220" x2="150" y2="350" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#81C784" />
                  <stop offset="1" stopColor="#1B5E20" />
                </linearGradient>
              </defs>
            </svg>
            <div className="mt-2 text-center text-xs text-slate-400 font-mono">
              Bandung Raya Smart Basin Model V1
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Summary Section */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-display font-semibold text-slate-900">Bandung Raya Live Summary</h2>
            <p className="text-slate-500 text-sm">Consolidating real-time environmental APIs for telemetry and public safety.</p>
          </div>
          <div className="text-xs text-slate-400 font-mono flex items-center gap-1 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
            <Activity className="w-3.5 h-3.5 text-slate-400 animate-pulse" />
            Sensor Station Time: {primaryLoc?.updatedAt}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* AQI Banner Card with dynamic text color based on AQI values */}
          <div className={`p-6 rounded-2xl border transition duration-200 shadow-sm ${currentAqiInfo.bg}`}>
            <div className="flex justify-between items-start">
              <span className="text-sm font-medium uppercase font-mono tracking-wider">Air Quality (Bandung)</span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${currentAqiInfo.badge} flex items-center gap-1 ring-1 ring-black/5`}>
                <span className={`w-1.5 h-1.5 rounded-full ${currentAqiInfo.dot}`}></span>
                {currentAqiInfo.text}
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-display font-bold">{primaryLoc?.aqi}</span>
              <span className="text-xs opacity-75 font-mono">US AQI</span>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs opacity-80 border-t border-black/5 pt-3 font-mono">
              <span>PM2.5: {primaryLoc?.pm25} µg/m³</span>
              <span>PM10: {primaryLoc?.pm10} µg/m³</span>
            </div>
          </div>

          {/* Temperature Widget */}
          <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <span className="text-sm text-slate-500 font-mono tracking-wider">Temperature</span>
              <Thermometer className="w-5 h-5 text-[#2E7D32]" />
            </div>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-display font-bold text-slate-800">{primaryLoc?.temperature}</span>
              <span className="text-xl text-slate-500">°C</span>
            </div>
            <div className="mt-4 text-xs text-slate-500 border-t border-slate-100 pt-3 flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${weather.color.replace('text-', 'bg-')}`}></span>
              <span>Condition: {weather.label}</span>
            </div>
          </div>

          {/* Humidity Widget */}
          <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <span className="text-sm text-slate-500 font-mono tracking-wider">Ambient Humidity</span>
              <Droplets className="w-5 h-5 text-sky-500" />
            </div>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-display font-bold text-slate-800">{primaryLoc?.humidity}</span>
              <span className="text-xl text-slate-500">%</span>
            </div>
            <div className="mt-4 text-xs text-slate-500 border-t border-slate-100 pt-3">
              Apparent discomfort level is low-moderate
            </div>
          </div>

          {/* Rain Index / Wind */}
          <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <span className="text-sm text-slate-500 font-mono tracking-wider">Precipitation & Wind</span>
              <CloudRain className="w-5 h-5 text-blue-500" />
            </div>
            <div className="mt-4 flex flex-col gap-1">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-display font-bold text-slate-800">{primaryLoc?.rainfall}</span>
                <span className="text-sm text-slate-500">mm rain</span>
              </div>
              <div className="text-sm font-semibold text-slate-700 flex items-center gap-1">
                <Wind className="w-4 h-4 text-teal-500" />
                <span>{primaryLoc?.windSpeed} km/h wind</span>
              </div>
            </div>
            <div className="mt-2 text-xs text-slate-500 border-t border-slate-100 pt-2 font-mono">
              Atm. Pressure: {primaryLoc?.pressure} hPa
            </div>
          </div>
        </div>
      </div>

      {/* Region Status Matrix */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <h3 className="text-lg font-display font-semibold text-slate-900 mb-4">Greater Bandung Area Coverage Matrix</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {locations.map((loc) => {
            const aqiColor = getAQIColorClasses(loc.aqi);
            const weatherConfig = getWeatherInfo(loc.weatherCode);
            return (
              <div key={loc.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 hover:border-slate-200 transition">
                <div className="flex items-center gap-1 text-xs text-slate-400 font-mono truncate mb-2">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  {loc.name}
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold font-display text-slate-800">{loc.temperature}°C</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold font-mono ${aqiColor.badge}`}>
                    AQI {loc.aqi}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500 border-t border-slate-100/80 pt-2 truncate leading-none">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400"></span>
                  {weatherConfig.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Access Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-display font-semibold text-slate-900 border-l-4 border-[#2E7D32] pl-3">Quick Navigation Portals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            onClick={() => onNavigate('#climate')}
            className="group p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-emerald-300 transition cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition duration-300">
              <Thermometer className="w-24 h-24 text-[#2E7D32]" />
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center mb-4 font-bold">
              01
            </div>
            <h4 className="font-display font-semibold text-[#2E7D32] group-hover:text-emerald-800 transition flex items-center gap-1">
              Climate Monitoring
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </h4>
            <p className="text-xs text-slate-500 mt-2">
              Deep dive into temperature readings, hourly pressure changes, and local Greater Bandung rainfall data.
            </p>
          </div>

          <div 
            onClick={() => onNavigate('#air-quality')}
            className="group p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-emerald-300 transition cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition duration-300">
              <Wind className="w-24 h-24 text-[#2E7D32]" />
            </div>
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 font-bold">
              02
            </div>
            <h4 className="font-display font-semibold text-indigo-600 group-hover:text-indigo-800 transition flex items-center gap-1">
              Air Quality Center
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </h4>
            <p className="text-xs text-slate-500 mt-2">
              Inspect fine micro-pollution particles (PM2.5, PM10) for Bandung, Cimahi, Lembang, and neighboring stations.
            </p>
          </div>

          <div 
            onClick={() => onNavigate('#statistics')}
            className="group p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-emerald-300 transition cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition duration-300">
              <TrendingUp className="w-24 h-24 text-teal-600" />
            </div>
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4 font-bold">
              03
            </div>
            <h4 className="font-display font-semibold text-teal-600 group-hover:text-teal-800 transition flex items-center gap-1">
              Analytical Statistics
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </h4>
            <p className="text-xs text-slate-500 mt-2">
              Review analytical dashboards, climate change indicators, and interactive radar/bar graphs for Bandung Basin.
            </p>
          </div>

          <div 
            onClick={() => onNavigate('#community')}
            className="group p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-emerald-300 transition cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition duration-300">
              <ShieldCheck className="w-24 h-24 text-amber-600" />
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4 font-bold">
              04
            </div>
            <h4 className="font-display font-semibold text-amber-600 group-hover:text-amber-800 transition flex items-center gap-1">
              Green Community
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </h4>
            <p className="text-xs text-slate-500 mt-2">
              Check citizen reforestation actions, report local environmental hazards, register custom carbon-reduction efforts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
