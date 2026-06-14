import React, { useState, useEffect } from 'react';
import { fetchLiveEnvironmentalData, getFallbackLocationsData, getFallbackTrends } from './api';
import { LocationData } from './types';
import { HomeView } from './components/HomeView';
import { ClimateView } from './components/ClimateView';
import { AirQualityView } from './components/AirQualityView';
import { StatsView } from './components/StatsView';
import { CommunityView } from './components/CommunityView';
import { AboutView } from './components/AboutView';
import { 
  Leaf, 
  CloudSun, 
  Wind, 
  Database, 
  Users, 
  Info, 
  Menu, 
  X,
  RefreshCw,
  Bell,
  CheckCircle,
  Activity,
  Heart
} from 'lucide-react';

export default function App() {
  const [currentHash, setCurrentHash] = useState<string>(window.location.hash || '#home');
  const [locations, setLocations] = useState<LocationData[]>([]);
  const [trends, setTrends] = useState<ReturnType<typeof getFallbackTrends> | null>(null);
  const [isLive, setIsLive] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Sync state with hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      setCurrentHash(hash || '#home');
      window.scrollTo(0, 0); // scroll to top on page switches to mock real multi-page experiences
      setMobileMenuOpen(false);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Fetch telemetry from local weather APIs or fallback gracefully on load
  const loadTelemetry = async (silent: boolean = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);

    try {
      const res = await fetchLiveEnvironmentalData();
      setLocations(res.locations);
      setTrends(res.trends);
      setIsLive(res.isLive);
    } catch (e) {
      console.warn("Telemetry loading exception, using fallback: ", e);
      setLocations(getFallbackLocationsData());
      setTrends(getFallbackTrends());
      setIsLive(false);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadTelemetry();

    // Auto refresh telemetry every 3 minutes
    const interval = setInterval(() => {
      loadTelemetry(true);
    }, 180000);

    return () => clearInterval(interval);
  }, []);

  const navigateTo = (hash: string) => {
    window.location.hash = hash;
  };

  // Dynamic Theme Styling depending on Bandung City AQI (US EPA classification)
  const bandungAqi = locations.find(l => l.id === 'bandung')?.aqi || 45;

  const getThemeConfig = (aqi: number) => {
    if (aqi <= 50) {
      // Good Theme
      return {
        accent: '#2E7D32',
        accentBg: 'bg-[#2E7D32]',
        accentText: 'text-[#2E7D32]',
        accentBorder: 'border-emerald-200',
        ring: 'focus:ring-emerald-500',
        banner: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        dot: 'bg-emerald-500',
        statusLabel: 'Sensors Healthy • Good Air Quality',
        textColor: 'text-emerald-700',
        bannerGlow: 'shadow-emerald-500/5'
      };
    } else if (aqi <= 100) {
      // Moderate Theme
      return {
        accent: '#D97706', // Amber-600
        accentBg: 'bg-amber-600',
        accentText: 'text-amber-600',
        accentBorder: 'border-amber-200',
        ring: 'focus:ring-amber-500',
        banner: 'bg-amber-50 text-amber-800 border-amber-200',
        dot: 'bg-amber-500',
        statusLabel: 'Air Caution • Moderate Quality',
        textColor: 'text-amber-700',
        bannerGlow: 'shadow-amber-500/5'
      };
    } else if (aqi <= 150) {
      // Unhealthy Theme
      return {
        accent: '#EA580C', // Orange-600
        accentBg: 'bg-orange-600',
        accentText: 'text-orange-600',
        accentBorder: 'border-orange-200',
        ring: 'focus:ring-orange-500',
        banner: 'bg-orange-50 text-orange-850 border-orange-200',
        dot: 'bg-orange-500',
        statusLabel: 'Hazard Warning • Sensitive Action Required',
        textColor: 'text-orange-700',
        bannerGlow: 'shadow-orange-500/5'
      };
    } else {
      // Very Unhealthy Theme
      return {
        accent: '#DC2626', // Red-600
        accentBg: 'bg-red-600',
        accentText: 'text-red-600',
        accentBorder: 'border-red-200',
        ring: 'focus:ring-red-500',
        banner: 'bg-red-50 text-red-850 border-red-200',
        dot: 'bg-red-600',
        statusLabel: 'Emergency Alert • High Pollution Warnings',
        textColor: 'text-red-700',
        bannerGlow: 'shadow-red-500/10'
      };
    }
  };

  const activeTheme = getThemeConfig(bandungAqi);

  const navItems = [
    { label: 'Overview Dashboard', hash: '#home', icon: Leaf },
    { label: 'Climate Station', hash: '#climate', icon: CloudSun },
    { label: 'Air Quality Station', hash: '#air-quality', icon: Wind },
    { label: 'Statistics & Indicators', hash: '#statistics', icon: Database },
    { label: 'Green Community', hash: '#community', icon: Users },
    { label: 'About Project', hash: '#about', icon: Info },
  ];

  // Render Page Content conditionally depending on hash
  const renderViewContent = () => {
    switch (currentHash) {
      case '#climate':
        return trends ? (
          <ClimateView locations={locations} trends={trends} />
        ) : (
          <div className="py-24 text-center text-slate-400">Trend data loading error...</div>
        );
      case '#air-quality':
        return trends ? (
          <AirQualityView locations={locations} trends={trends} />
        ) : (
          <div className="py-24 text-center text-slate-400">Air telemetry dataset loading...</div>
        );
      case '#statistics':
        return <StatsView locations={locations} />;
      case '#community':
        return <CommunityView />;
      case '#about':
        return <AboutView />;
      case '#home':
      default:
        return <HomeView locations={locations} onNavigate={navigateTo} isLive={isLive} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7F6] text-slate-800 flex flex-col font-sans transition-colors duration-500 selection:bg-[#2E7D32]/10 selection:text-[#2E7D32]">
      
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100/80 shadow-xs transition duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo Brand */}
            <div 
              onClick={() => navigateTo('#home')} 
              className="flex items-center gap-3 cursor-pointer group select-none"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#2E7D32]/10 text-[#2E7D32] flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:bg-[#2E7D32]/25 shadow-inner">
                <Leaf className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="text-xl font-display font-bold text-slate-900 tracking-tight flex items-center leading-none">
                  EcoBandung
                </span>
                <span className="text-[10px] font-bold text-slate-400 tracking-widest font-mono uppercase block mt-1">
                  Monitor Platform
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1.5">
              {navItems.map((item) => {
                const isActive = currentHash === item.hash;
                const Icon = item.icon;
                return (
                  <button
                    key={item.hash}
                    onClick={() => navigateTo(item.hash)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider font-display transition cursor-pointer ${
                      isActive 
                        ? 'bg-[#2E7D32]/15 text-[#2E7D32] shadow-xs' 
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#2E7D32]' : 'text-slate-400'}`} />
                    {item.label.split(' ')[0]} {/* shortened labels for perfect spacing */}
                  </button>
                );
              })}
            </nav>

            {/* Active AQI Dynamic Indicator Badge */}
            <div className="hidden md:flex items-center gap-3">
              {refreshing ? (
                <RefreshCw className="w-4 h-4 text-slate-400 animate-spin" />
              ) : (
                <button 
                  onClick={() => loadTelemetry(true)}
                  title="Force station telemetry update"
                  className="w-8 h-8 rounded-full hover:bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              )}

              <div className={`flex items-center gap-2.5 px-4 py-2 border rounded-full text-xs font-semibold ${activeTheme.banner} tracking-tight shadow-xs ${activeTheme.bannerGlow} transition duration-500`}>
                <span className="relative flex h-2 w-2">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${activeTheme.dot} opacity-75`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${activeTheme.dot}`}></span>
                </span>
                <span className="font-mono">Bandung AQI: <strong className="font-bold">{bandungAqi}</strong></span>
              </div>
            </div>

            {/* Mobile Menu Actions */}
            <div className="flex items-center gap-3 lg:hidden">
              <button 
                onClick={() => loadTelemetry(true)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-lg border border-slate-100 bg-slate-50 cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-600 hover:text-slate-950 rounded-lg border border-slate-150 bg-slate-50 cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile slide drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-5 space-y-3.5 shadow-md">
            {navItems.map((item) => {
              const isActive = currentHash === item.hash;
              const Icon = item.icon;
              return (
                <button
                  key={item.hash}
                  onClick={() => navigateTo(item.hash)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider font-display transition duration-150 text-left ${
                    isActive 
                      ? 'bg-[#2E7D32]/10 text-[#2E7D32]' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  {item.label}
                </button>
              );
            })}
            <div className={`mt-4 p-4 border rounded-xl flex items-center gap-2 text-xs font-semibold ${activeTheme.banner} transition duration-500`}>
              <span className={`h-2.5 w-2.5 rounded-full ${activeTheme.dot} shrink-0`}></span>
              <span>{activeTheme.statusLabel}</span>
            </div>
          </div>
        )}
      </header>

      {/* Main Body */}
      {loading ? (
        <div className="flex-1 flex flex-col items-center justify-center py-32 space-y-4">
          <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-[#2E7D32] animate-spin"></div>
          <p className="text-slate-500 text-sm font-mono tracking-wider animate-pulse uppercase font-semibold">
            Synchronizing EcoBandung Sensory Grid...
          </p>
        </div>
      ) : (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {renderViewContent()}
        </main>
      )}

      {/* Standard Citizen Alert Ticker */}
      <div className={`bg-slate-900 border-y border-slate-800 py-3 block h-11 overflow-hidden relative`}>
        <div className="absolute inset-y-0 left-0 bg-slate-900 w-16 z-10 flex items-center pl-4 font-mono font-bold text-slate-400 text-[10px] uppercase tracking-wider">
          <Bell className="w-3.5 h-3.5 mr-1 text-[#66BB6A] animate-bounce" /> Alerts:
        </div>
        <div className="flex items-center gap-x-24 select-none whitespace-nowrap animate-[marquee_35s_linear_infinite] whitespace-nowrap pl-24 text-[11px] text-slate-300 font-mono">
          <span>[STATION NEWS] Dynamic Open-Meteo climate monitoring models online for Bandung Raya sub-districts.</span>
          <span>[ALERT: CLEAN AIR] Lembang registered a peak AQI index of 38, making it the cleanest highland microclimate today.</span>
          <span>[CITIZEN SCIENCE] New river rehabilitation campaign organized by Wildan Yusuf F starting path June 20 at Babakan Siliwangi. Volunteers welcomed!</span>
          <span>[POLICY INDEX] Bandung municipality introduces new low-emission targets for downtown corridors in 2026.</span>
        </div>
      </div>

      {/* Footer conforming to guidelines */}
      <footer className="bg-white border-t border-slate-100 py-12 text-center text-slate-400 font-mono text-xs">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          
          {/* Logo brand details inside footer */}
          <div className="flex items-center justify-center gap-2 text-slate-600">
            <Leaf className="w-5 h-5 text-[#2E7D32]" />
            <span className="font-display font-bold text-slate-800 tracking-tight text-sm uppercase">EcoBandung Registry</span>
          </div>

          <p className="max-w-md mx-auto leading-relaxed text-slate-500">
            EcoBandung Monitor. A smart municipal environmental dashboard designed to empower carbon audits and environmental monitoring. Open telemetry integrations are licensed under Apache 2.0.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-semibold text-slate-400 border-t border-slate-50 pt-6">
            <span>Director: Wildan Yusuf F</span>
            <span>•</span>
            <span>Powered by Open-Meteo & US EPA Standards</span>
            <span>•</span>
            <span>Sensor Networks: Active (5 Regions)</span>
          </div>

          <p className="text-[10px] text-slate-400 pt-2">
            © 2026 Greater Bandung Environmental Agency Collaboratives. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Embedded CSS for custom inline keyframes marquee */}
      <style>{`
        @keyframes marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
      `}</style>
    </div>
  );
}
