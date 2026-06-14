import React, { useState, useEffect } from 'react';
import { CommunityEvent, EnvironmentalActionReport } from '../types';
import { 
  Users, 
  MapPin, 
  Calendar, 
  Award, 
  Plus, 
  CheckCircle, 
  Search, 
  Filter, 
  ChevronRight, 
  Flame,
  Check,
  Send,
  Sparkles,
  Heart
} from 'lucide-react';

export const CommunityView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('All');

  // Pre-seed Beautiful Environmental Communities & Events
  const INITIAL_EVENTS: CommunityEvent[] = [
    {
      id: 'e1',
      title: 'Cikapundung River Trash Clean-Up Drive',
      organizer: 'Cikapundung River Care Foundation (Komunitas Cikapundung Bersih)',
      date: '2026-06-20',
      location: 'Cikapundung River Corridor, Babakan Siliwangi',
      type: 'River Cleanup',
      description: 'Join local citizens and volunteers in extracting plastic wastes and dredging silt to support ecological rehabilitation of Cikapundung.',
      participants: 124,
      status: 'Upcoming'
    },
    {
      id: 'e2',
      title: 'Lembang Reforestation & Seedling Rallies',
      organizer: 'Bandung Re-Greening Corporate (Hijau Bandung Raya)',
      date: '2026-06-12',
      location: 'Mount Manglayang foothill forest nursery',
      type: 'Tree Planting',
      description: 'Planted over 1,500 endemic pine and multi-purpose tree seedlings to combat highland soil degradation and preserve natural mountain aquifers.',
      participants: 280,
      status: 'Completed'
    },
    {
      id: 'e3',
      title: 'Dago Household Organic Composting Workshop',
      organizer: 'Dago Eco-Warriors Association',
      date: '2026-06-25',
      location: 'Dago Community Center Hall B',
      type: 'Education',
      description: 'Learn simple zero-waste compost practices in your backyard using Bandung Raya household food scraps. Free biodegradable composting bags included.',
      participants: 45,
      status: 'Upcoming'
    },
    {
      id: 'e4',
      title: 'Soreang Waste Bank Integration Seminar',
      organizer: 'Bank Sampah Soreang Mandiri',
      date: '2026-06-08',
      location: 'Soreang Central Waste Administration Office',
      type: 'Recycling',
      description: 'Encouraging residents to deposit household plastic materials in exchange for regional digital wallets. 4 tons of high-grade PET separated.',
      participants: 98,
      status: 'Completed'
    },
    {
      id: 'e5',
      title: 'EcoBandung Climate Action Campaign Rally',
      organizer: 'Bandung Raya Climate Coalition',
      date: '2026-07-02',
      location: 'Gasibu Plaza / Gedung Sate Boulevard',
      type: 'Campaign',
      description: 'Public march and student presentations demanding stronger local low-emission zone mandates in metropolitan Bandung.',
      participants: 350,
      status: 'Upcoming'
    }
  ];

  const [events, setEvents] = useState<CommunityEvent[]>(() => {
    const saved = localStorage.getItem('ecobandung_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  // State for Form Submissions
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    communityName: '',
    activityType: 'Tree Planting',
    location: '',
    activityDate: '',
    description: ''
  });

  const [userReports, setUserReports] = useState<EnvironmentalActionReport[]>(() => {
    const saved = localStorage.getItem('ecobandung_reports');
    return saved ? JSON.parse(saved) : [];
  });

  const [formSuccess, setFormSuccess] = useState(false);

  useEffect(() => {
    localStorage.setItem('ecobandung_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('ecobandung_reports', JSON.stringify(userReports));
  }, [userReports]);

  // Handle Action Registration form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.location || !formData.activityDate) {
      alert("Please populate all outstanding mandatory fields.");
      return;
    }

    const newReport: EnvironmentalActionReport = {
      id: 'rep_' + Date.now(),
      fullName: formData.fullName,
      email: formData.email,
      communityName: formData.communityName || 'Independent Volunteer',
      activityType: formData.activityType as any,
      location: formData.location,
      description: formData.description || 'No description supplied',
      activityDate: formData.activityDate,
      approved: false
    };

    // Formulate a dynamic Community Event inside upcoming if activity date is in future
    const isFuture = new Date(formData.activityDate) > new Date();
    if (isFuture) {
      const newEvent: CommunityEvent = {
        id: 'evt_' + Date.now(),
        title: `${formData.activityType}: Citizen ${formData.location} Drive`,
        organizer: formData.communityName || formData.fullName,
        date: formData.activityDate,
        location: formData.location,
        type: mapTypeToEventCategory(formData.activityType),
        description: formData.description || 'Citizen submitted public action.',
        participants: 1,
        status: 'Upcoming'
      };
      setEvents(prev => [newEvent, ...prev]);
    }

    setUserReports(prev => [newReport, ...prev]);
    setFormSuccess(true);

    // Reset Form
    setFormData({
      fullName: '',
      email: '',
      communityName: '',
      activityType: 'Tree Planting',
      location: '',
      activityDate: '',
      description: ''
    });

    setTimeout(() => setFormSuccess(false), 5000);
  };

  const mapTypeToEventCategory = (type: string): CommunityEvent['type'] => {
    if (type.includes('Tree')) return 'Tree Planting';
    if (type.includes('River')) return 'River Cleanup';
    if (type.includes('Recycl')) return 'Recycling';
    if (type.includes('Educat')) return 'Education';
    return 'Campaign';
  };

  const getEventBadgeColor = (type: CommunityEvent['type']) => {
    switch(type) {
      case 'Tree Planting': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'River Cleanup': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Recycling': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Education': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Campaign':
      default:
        return 'bg-violet-50 text-violet-700 border-violet-200';
    }
  };

  const filteredEvents = events.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          e.organizer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          e.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedTypeFilter === 'All' || e.type === selectedTypeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-950 flex items-center gap-2">
            <Users className="w-8 h-8 text-[#2E7D32]" />
            Greater Bandung Green Community
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Empowering residents to report restoration campaigns, organize climate drives, and participate in active ecological actions.
          </p>
        </div>
      </div>

      {/* Grid: Registration Form (Left) & Active Communities Feed (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Registration Form Portal (Left 5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-50 pb-4">
            <h3 className="text-lg font-display font-bold text-slate-900 flex items-center gap-1.5">
              <Award className="w-5 h-5 text-[#2E7D32]" />
              Register Environmental Action
            </h3>
            <p className="text-xs text-slate-400 mt-1">Register your group activities, planting drives or waste audits to the Bandung municipal registry.</p>
          </div>

          {formSuccess && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-sm">
                <Check className="w-4 h-4 text-emerald-600 font-bold" /> Submission Registered!
              </div>
              <p>Your eco-activity has been logged successfully and appended to our live community dashboard.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">Full Name *</label>
              <input 
                type="text" 
                required
                value={formData.fullName}
                onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                placeholder="E.g., Drg. Wildan"
                className="bg-slate-50 focus:bg-white focus:ring-1 focus:ring-[#2E7D32] outline-none border border-slate-200 rounded-xl px-4 py-2.5 text-sm transition"
              />
            </div>

            <div className="grid grid-cols-1 gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">Email *</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="ywildan659@gmail.com"
                className="bg-slate-50 focus:bg-white focus:ring-1 focus:ring-[#2E7D32] outline-none border border-slate-200 rounded-xl px-4 py-2.5 text-sm transition"
              />
            </div>

            <div className="grid grid-cols-1 gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">Community / Society Name</label>
              <input 
                type="text" 
                value={formData.communityName}
                onChange={(e) => setFormData(prev => ({ ...prev, communityName: e.target.value }))}
                placeholder="E.g., Cikapundung Bersih"
                className="bg-slate-50 focus:bg-white focus:ring-1 focus:ring-[#2E7D32] outline-none border border-slate-200 rounded-xl px-4 py-2.5 text-sm transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">Activity Type</label>
                <select
                  value={formData.activityType}
                  onChange={(e) => setFormData(prev => ({ ...prev, activityType: e.target.value }))}
                  className="bg-slate-50 outline-none border border-slate-200 rounded-xl px-3 py-2.5 text-sm transition"
                >
                  <option value="Tree Planting">Tree Planting / Reforest</option>
                  <option value="River Cleanup">River Care & Clean</option>
                  <option value="Recycling Programs">Recycling Waste Bank</option>
                  <option value="Environmental Education">Public Education</option>
                  <option value="Environmental Campaign">Advocacy Rally</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">Date *</label>
                <input 
                  type="date" 
                  required
                  value={formData.activityDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, activityDate: e.target.value }))}
                  className="bg-slate-50 focus:bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">Location Station / Subdistrict *</label>
              <input 
                type="text" 
                required
                value={formData.location}
                onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                placeholder="E.g., Babakan Siliwangi/Dago"
                className="bg-slate-50 focus:bg-white focus:ring-1 focus:ring-[#2E7D32] outline-none border border-slate-200 rounded-xl px-4 py-2.5 text-sm transition"
              />
            </div>

            <div className="grid grid-cols-1 gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">Activity Description / Targets</label>
              <textarea 
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Write goals, tree count, target weight or educational curriculum details..."
                className="bg-slate-50 focus:bg-white focus:ring-1 focus:ring-[#2E7D32] outline-none border border-slate-200 rounded-xl p-4 text-sm transition resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#2E7D32] hover:bg-[#2E7D32]/95 text-white font-semibold py-3.5 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" /> Submit Report
            </button>
          </form>
        </div>

        {/* Community Events & Search Matrix (Right 7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-display font-bold text-slate-900 border-l-4 border-[#2E7D32] pl-3">Active Civil Campaigns & Meetings</h3>
            
            {/* Search/Filter Controls */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-2">
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search events, organizers..."
                  className="w-full bg-slate-50 focus:bg-white outline-none border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs transition"
                />
              </div>

              {/* Type Category Filter */}
              <div className="flex flex-wrap gap-1.5">
                {['All', 'Tree Planting', 'River Cleanup', 'Recycling', 'Education', 'Campaign'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTypeFilter(tag)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${selectedTypeFilter === tag ? 'bg-emerald-50 border-emerald-250 text-[#2E7D32]' : 'bg-slate-50 border-slate-100 text-slate-500 hover:bg-slate-100'}`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* List Feed */}
            {filteredEvents.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs font-mono">
                No ecological tasks registered under selected query.
              </div>
            ) : (
              <div className="space-y-4 pt-2">
                {filteredEvents.map((act) => (
                  <div key={act.id} className="p-5 rounded-2xl border border-slate-100/80 hover:border-slate-200 bg-slate-50/50 hover:bg-white transition duration-200 space-y-3.5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4">
                      {act.status === 'Completed' ? (
                        <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[9px] uppercase font-bold font-mono tracking-wider">
                          Completed
                        </span>
                      ) : (
                        <span className="bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded text-[9px] uppercase font-bold font-mono tracking-wider animate-pulse inline-flex items-center gap-0.5">
                          <Flame className="w-2.5 h-2.5 text-amber-500" /> Upcoming
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5 max-w-[85%]">
                      <span className={`inline-block px-2.5 py-0.5 text-[10px] font-bold uppercase font-mono tracking-wider rounded border ${getEventBadgeColor(act.type)}`}>
                        {act.type}
                      </span>
                      <h4 className="text-base font-bold text-slate-800 leading-tight group-hover:text-[#2E7D32] transition">
                        {act.title}
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed font-sans">
                        {act.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-400 font-mono border-t border-slate-100/85 pt-3">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          {act.organizer}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {act.location}
                        </span>
                      </div>
                      <span className="flex items-center gap-1 font-semibold text-[#2E7D32] bg-emerald-500/5 px-2 py-0.5 rounded">
                        <Calendar className="w-3.5 h-3.5" />
                        {act.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* User Submitted Logs Grid */}
          {userReports.length > 0 && (
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="text-lg font-display font-bold text-slate-900">Your Action Footprints ({userReports.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userReports.map((usr) => (
                  <div key={usr.id} className="p-4 rounded-xl border border-dashed border-emerald-300 bg-emerald-50/10 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold font-mono text-emerald-800 uppercase bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                        Pending Admin Review
                      </span>
                      <h5 className="font-bold text-slate-800 mt-2 text-sm">{usr.activityType}</h5>
                      <p className="text-[11px] text-slate-500 mt-1 lines-clamp-2">{usr.description}</p>
                    </div>
                    <div className="border-t border-slate-100 pt-2.5 mt-3 text-[10px] text-slate-400 font-mono flex justify-between">
                      <span>By: {usr.fullName}</span>
                      <span>{usr.activityDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Environmental awareness quotes card */}
          <div className="bg-emerald-800 text-white rounded-3xl p-8 shadow-md relative overflow-hidden flex flex-col justify-between">
            <div className="absolute right-0 bottom-0 p-8 transform translate-x-4 translate-y-4 opacity-10">
              <Heart className="w-48 h-48 text-white fill-white" />
            </div>
            <p className="text-xl italic font-display leading-relaxed max-w-xl">
              "We do not inherit the earth from our ancestors, we borrow it from our children. Saving Greater Bandung's atmospheric lungs starts at home."
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="h-0.5 w-10 bg-[#66BB6A]"></span>
              <span className="text-xs uppercase font-bold tracking-wider font-mono">EcoBandung Citizen Oath</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
