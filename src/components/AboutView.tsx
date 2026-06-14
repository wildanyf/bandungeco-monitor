import React from 'react';
import { 
  Building, 
  Map, 
  Target, 
  Flame, 
  ShieldCheck, 
  Award, 
  Users, 
  Trees, 
  Heart,
  Globe,
  Compass,
  FileCheck2
} from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="space-y-12 animate-fade-in">
      
      {/* Intro visual banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 lg:p-12 shadow-lg relative overflow-hidden">
        {/* Soft abstract graphic meshes */}
        <div className="absolute top-0 right-0 w-[450px] h-[300px] bg-emerald-700/20 rounded-full blur-3xl -mr-32 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[200px] bg-sky-700/10 rounded-full blur-3xl -ml-16 -mb-8"></div>
        
        <div className="relative max-w-3xl space-y-4">
          <span className="text-xs font-bold font-mono text-[#66BB6A] uppercase tracking-widest flex items-center gap-1">
            <Compass className="w-4 h-4 text-[#66BB6A]" /> ABOUT THE PLATFORM
          </span>
          <h1 className="text-4xl lg:text-5xl font-display font-bold leading-tight">
            Protecting Bandung Raya's Microclimates Through Dynamic Public Telemetry
          </h1>
          <p className="text-slate-300 text-sm lg:text-base leading-relaxed">
            EcoBandung Monitor was conceived as an open smart city initiative to consolidate atmospheric sensors, meteorological telemetry, and community actions into a transparent dashboard. Our goal is to equip citizen-scientists, urban researchers, and environmental coalitions with actionable climate insight.
          </p>
        </div>
      </div>

      {/* Vision, Mission and values row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm text-center space-y-3">
          <div className="w-12 h-12 bg-emerald-50 text-[#2E7D32] rounded-full flex items-center justify-center mx-auto">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-slate-900 text-base">Our Vision</h3>
          <p className="text-slate-500 text-xs leading-relaxed">
            Establishing the Greater Bandung Area as a leading smart environmental basin, where policy decisions and community tree-planting campaigns are authoritatively guided by open real-time telemetry.
          </p>
        </div>

        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm text-center space-y-3">
          <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-full flex items-center justify-center mx-auto">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-slate-900 text-base">Our Mission</h3>
          <p className="text-slate-500 text-xs leading-relaxed">
            To integrate scattered sensory networks into an easily accessible, high-fidelity platform, educating the community on PM microparticulates, and stimulating citizen raliies through active engagement.
          </p>
        </div>

        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm text-center space-y-3">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-slate-900 text-base">Core Philosophy</h3>
          <p className="text-slate-500 text-xs leading-relaxed">
            Preserving Bandung's geographical unique heritage is not a task for single entities; transparency, open integrations, and localized microclimactic stewardship form our three structural pillars.
          </p>
        </div>
      </div>

      {/* Structured environmental challenges analysis */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 lg:p-8 shadow-sm space-y-6">
        <h3 className="text-xl font-display font-bold text-slate-950 border-l-4 border-[#2E7D32] pl-3">
          Critical Climate Challenges Facing Bandung Raya
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="p-4 bg-rose-50/50 border border-rose-100 rounded-xl space-y-2">
              <h4 className="text-sm font-semibold font-display text-rose-900 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-rose-600" />
                The Basin Thermal Trapping Effect
              </h4>
              <p className="text-[11px] text-slate-650 leading-relaxed">
                Geographically centered in a high-elevation volcano-tectonic basin surrounded by mountain ridges, Greater Bandung acts as a physical heat sink. Greenhouse emissions can get physically trapped in low air currents, elevating ambient heat indices and reinforcing persistent urban heat islands.
              </p>
            </div>

            <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl space-y-2">
              <h4 className="text-sm font-semibold font-display text-blue-900 flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-blue-600" />
                Severe Runoff & River Silting
              </h4>
              <p className="text-[11px] text-slate-650 leading-relaxed">
                Rapid asphalt sealing coupled with intense equatorial monsoons creates dramatic surface runoff. Without enough mountain forests to absorb heavy monsoonal rainfall, topsoil erodes into regional river channels like the Cikapundung and Citarum, leading to silting and downstream urban floods.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-xl space-y-2">
              <h4 className="text-sm font-semibold font-display text-amber-900 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-600" />
                Rising Fine PM2.5 Concentrations
              </h4>
              <p className="text-[11px] text-slate-650 leading-relaxed">
                Aggressive increase in motorized traffic inside urban centers pushes microparticulates (PM2.5) above WHO-safe thresholds on busy corridors. These small particles bypass standard human biological filters, highlighting the critical need for round-the-clock air monitors to protect public health.
              </p>
            </div>

            <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl space-y-2">
              <h4 className="text-sm font-semibold font-display text-emerald-950 flex items-center gap-1.5">
                <Trees className="w-4 h-4 text-emerald-600" />
                Preserving Lembang & Southern Aquifers
              </h4>
              <p className="text-[11px] text-slate-650 leading-relaxed">
                Highland agriculture and real estate developments around Lembang threaten some of Bandung's most vital water catchment zones. Sustained tree planting is highly critical is these elevated areas to recharge subterranean aquifers and maintain stable clean water wells.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Profile Grid */}
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-2xl font-display font-bold text-slate-900">Initiative Stakeholders & Contributors</h3>
          <p className="text-slate-500 text-xs mt-1">Representing collaborations between academic institutes, civil groups, and smart city developers.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border border-slate-100 rounded-2xl p-5 text-center space-y-3 shadow-sm hover:border-emerald-300 transition">
            <div className="w-16 h-16 rounded-full overflow-hidden mx-auto bg-slate-100 flex items-center justify-center font-bold text-lg text-slate-500 border-2 border-emerald-500/25">
              W.Y
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Wildan Yusuf F</h4>
              <span className="text-[10px] text-[#2E7D32] bg-emerald-500/5 px-2 py-0.5 rounded-full font-semibold font-mono uppercase tracking-wider">Project Director</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Spearheading regional green alliances and coordinating public ecological sensor placement campaigns.
            </p>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5 text-center space-y-3 shadow-sm hover:border-emerald-300 transition">
            <div className="w-16 h-16 rounded-full overflow-hidden mx-auto bg-slate-100 flex items-center justify-center font-bold text-lg text-slate-500 border-2 border-emerald-500/25">
              K.Z
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Khalid M Zhafran</h4>
              <span className="text-[10px] text-indigo-700 bg-indigo-500/5 px-2 py-0.5 rounded-full font-semibold font-mono uppercase tracking-wider">Lead Meteorologist</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Analyzing satellite data streams, microclimates, and developing predictive models for the Bandung Basin.
            </p>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5 text-center space-y-3 shadow-sm hover:border-emerald-300 transition">
            <div className="w-16 h-16 rounded-full overflow-hidden mx-auto bg-slate-100 flex items-center justify-center font-bold text-lg text-slate-500 border-2 border-emerald-500/25">
              M.A
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">M Alifian Hayat</h4>
              <span className="text-[10px] text-teal-700 bg-teal-500/5 px-2 py-0.5 rounded-full font-semibold font-mono uppercase tracking-wider">Data Engineer</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Managing API integrations, sensor calibration, and optimizing telemetry transmission speeds.
            </p>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5 text-center space-y-3 shadow-sm hover:border-emerald-300 transition">
            <div className="w-16 h-16 rounded-full overflow-hidden mx-auto bg-slate-100 flex items-center justify-center font-bold text-lg text-slate-500 border-2 border-emerald-500/25">
              D.T
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Daffa Taqiyudin</h4>
              <span className="text-[10px] text-amber-700 bg-amber-500/5 px-2 py-0.5 rounded-full font-semibold font-mono uppercase tracking-wider">Community Liaison</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Liaising with environmental NGOs and mobilizing citizen campaigns for reforestation across Bandung Raya.
            </p>
          </div>
        </div>
      </div>

      {/* Partner Logos/Text section */}
      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-center space-y-4">
        <h4 className="text-xs uppercase font-bold tracking-widest text-slate-400 font-mono">Academic & Institutional Research Allies</h4>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-[#2E7D32] grayscale opacity-75 text-sm font-semibold font-display">
          <span>UNPAD (Universitas Padjadjaran)</span>
          <span>•</span>
          <span>Bandung Smart City Center</span>
          <span>•</span>
          <span>DKP Jawa Barat Environmental Agency</span>
          <span>•</span>
          <span>Cikapundung Eco-Coalition</span>
        </div>
      </div>
    </div>
  );
};
