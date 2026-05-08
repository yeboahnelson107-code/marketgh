import React, { useState } from 'react';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { DiscoveryFilter } from './components/DiscoveryFilter';
import { AIMatching } from './components/AIMatching';
import { AddListingForm } from './components/AddListingForm';
import { EscrowDashboard } from './components/EscrowDashboard';
import { TalentCard } from './components/TalentCard';
import { Users, Compass, Radio } from 'lucide-react';

const MainMarketplaceContent: React.FC = () => {
  const { freelancers, buyerCoords } = useMarketplace();

  // Search & filter states
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [maxRate, setMaxRate] = useState<number>(60);
  const [sortBy, setSortBy] = useState<'rating' | 'jobs' | 'rate_asc' | 'distance'>('rating');

  // Compute spherical distance
  const computeDistanceKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    if (lat1 === 0 && lon1 === 0) return 0;
    const R = 6371;
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
  };

  // Filter logic
  const filteredFreelancers = freelancers.filter(f => {
    // Category check
    if (selectedCategory !== 'All Categories' && f.category !== selectedCategory) {
      return false;
    }

    // Rate check
    if (f.hourlyRate > maxRate) {
      return false;
    }

    // Search query check
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = f.name.toLowerCase().includes(q);
      const matchTitle = f.title.toLowerCase().includes(q);
      const matchBio = f.bio.toLowerCase().includes(q);
      const matchLoc = f.location.toLowerCase().includes(q) || f.country.toLowerCase().includes(q);
      const matchSkills = f.skills.some(s => s.toLowerCase().includes(q));

      if (!matchName && !matchTitle && !matchBio && !matchLoc && !matchSkills) {
        return false;
      }
    }

    return true;
  });

  // Sort logic
  const sortedFreelancers = [...filteredFreelancers].sort((a, b) => {
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    if (sortBy === 'jobs') {
      return b.completedJobs - a.completedJobs;
    }
    if (sortBy === 'rate_asc') {
      return a.hourlyRate - b.hourlyRate;
    }
    if (sortBy === 'distance') {
      const distA = computeDistanceKm(buyerCoords.lat, buyerCoords.lng, a.coordinates.lat, a.coordinates.lng);
      const distB = computeDistanceKm(buyerCoords.lat, buyerCoords.lng, b.coordinates.lat, b.coordinates.lng);
      return distA - distB;
    }
    return 0;
  });

  // Highlight selection handler for AI recommendations
  const handleSelectFreelancerFromAI = (targetId: string) => {
    // Scroll smoothly to talent list or auto-set keywords
    const targetGuy = freelancers.find(f => f.id === targetId);
    if (targetGuy) {
      setSelectedCategory('All Categories');
      setSearchQuery(targetGuy.name);
      // Ensure budget allows viewing them
      if (maxRate < targetGuy.hourlyRate) {
        setMaxRate(targetGuy.hourlyRate + 5);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-amber-200 selection:text-amber-900">
      
      <Header />
      <Toast />

      {/* Hero Banner Showcase */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-600 to-emerald-700 text-white py-12 px-4 sm:px-6 lg:px-8 shadow-inner relative overflow-hidden">
        {/* Absolute decorative watermark shapes */}
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/5 rounded-full pointer-events-none"></div>
        <div className="absolute left-1/3 bottom-0 translate-y-1/2 w-64 h-64 bg-black/10 rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-amber-200 tracking-wide">
                <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
                <span>Pan-African Mobile Money Escrow Integrations Live</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none text-white font-serif">
                Local Skills Marketplace <br />
                <span className="text-amber-200 font-sans tracking-normal underline decoration-white/30">African Fiverr</span> Reimagined
              </h2>

              <p className="text-sm sm:text-base text-slate-100 max-w-2xl leading-relaxed">
                Empowering incredibly talented individuals to connect seamlessly with verified buyers across Lagos, Nairobi, Johannesburg, Dakar, Kigali, Accra, and Cairo. Featuring <strong>Spherical Proximity Discovery</strong>, <strong>Instant Smart-Escrow Payments</strong> to build critical trust, and neural <strong>AI Recommendations</strong>.
              </p>

              {/* Verified Badges Row */}
              <div className="flex flex-wrap gap-3 pt-2 text-xs">
                <div className="bg-white/10 backdrop-blur-sm p-2 rounded-lg border border-white/20 flex items-center space-x-1.5">
                  <span className="text-emerald-300 font-bold">✓ 100% Secure Trust</span>
                  <span className="text-white/70">| Pay only upon delivery</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-2 rounded-lg border border-white/20 flex items-center space-x-1.5">
                  <span className="text-amber-200 font-bold">✓ 5 Deep Categories</span>
                  <span className="text-white/70">| Graphic Design, Tutoring, Coding...</span>
                </div>
              </div>
            </div>

            {/* Quick Metrics stats banner */}
            <div className="lg:col-span-4 bg-slate-950/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-4">
              <h3 className="text-xs uppercase tracking-widest font-black text-amber-400">
                🚀 React & Stack Mastery Proof
              </h3>
              
              <p className="text-[11px] text-slate-300 leading-normal">
                This production interface natively showcases mastery of:
              </p>

              <ul className="space-y-1 text-xs font-mono text-slate-200 pl-2 border-l-2 border-amber-500">
                <li>🔹 <strong>Core React:</strong> Components, Props, Custom Hooks, global Context API states</li>
                <li>🔹 <strong>Modern UI:</strong> Tailwind CSS v4, dynamic shadcn-look-alike response badges</li>
                <li>🔹 <strong>State & Auth:</strong> Live role context simulation (Firebase / Clerk session mode)</li>
                <li>🔹 <strong>API & Forms:</strong> Axios mock payload interceptors, dynamic validation safeguards</li>
              </ul>

              <div className="pt-2 text-[10px] text-slate-400 italic">
                💡 Switch between Client (Buyer) and Talent (Freelancer) views at the top right to test complete workflows!
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Working Grid Layout */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* AI Talent Matchmaker Section */}
        <AIMatching onSelectFreelancer={handleSelectFreelancerFromAI} />

        {/* Dynamic Location-based Discovery & Category Selector */}
        <DiscoveryFilter 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          maxRate={maxRate}
          setMaxRate={setMaxRate}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {/* Escrow Payments control vault */}
        <EscrowDashboard />

        {/* Service listings submissions module */}
        <AddListingForm />

        {/* Service Listings Directory Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-2 border-b border-slate-200 gap-2">
          <div>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight flex items-center">
              <Users className="w-5 h-5 text-emerald-600 mr-2" />
              Verified Local Talent Directory
            </h3>
            <p className="text-xs text-slate-500">
              Showing <strong className="text-emerald-700">{sortedFreelancers.length}</strong> available skills matching your origin proximity & budget criteria.
            </p>
          </div>

          {/* Quick Clear filters */}
          {(selectedCategory !== 'All Categories' || searchQuery !== '' || maxRate < 100) && (
            <button
              onClick={() => {
                setSelectedCategory('All Categories');
                setSearchQuery('');
                setMaxRate(100);
              }}
              className="text-xs text-rose-600 hover:underline font-bold bg-rose-50 px-2 py-1 rounded border border-rose-200"
            >
              Reset Search Filters ✕
            </button>
          )}
        </div>

        {/* Responsive Freelancers Cards Grid */}
        {sortedFreelancers.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
              <Compass className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">No Talent Found Nearby With These Exact Parameters</h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Try raising the maximum hourly rate slider, selecting &quot;All Categories&quot;, or choosing a different African Hub city from the top dropdown selector.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All Categories');
                setSearchQuery('');
                setMaxRate(100);
              }}
              className="mt-2 bg-emerald-600 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all"
            >
              Show All Continental Talent
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedFreelancers.map((freelancer) => (
              <TalentCard 
                key={freelancer.id} 
                freelancer={freelancer} 
                buyerCoords={buyerCoords} 
              />
            ))}
          </div>
        )}

        {/* African Feature highlight grid */}
        <section className="bg-slate-900 text-slate-300 rounded-2xl p-8 mt-12 border border-slate-800">
          <h4 className="text-white font-bold text-lg mb-4 text-center">
            ✨ Engineered for Robust Scalability Across Africa
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="font-bold text-amber-400 text-sm mb-1">🌍 Pan-African Proximity</div>
              <p className="leading-relaxed text-slate-400">
                Talented people often struggle to meet local buyers. Our geographical origin calculators map coordinates to let startups discover designers, editors, and tutors right in their neighborhood or across specific tech hubs.
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="font-bold text-emerald-400 text-sm mb-1">🔒 Guaranteed Escrow</div>
              <p className="leading-relaxed text-slate-400">
                Critical for trust. Buyers deposit funds into an automated staging wallet linked directly to local mobile payments (M-Pesa, Paystack). The freelancer receives notifications to work without fear of non-payment.
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="font-bold text-indigo-400 text-sm mb-1">🧠 Neural Matchmaker</div>
              <p className="leading-relaxed text-slate-400">
                Clients do not have to scroll for hours. Our instant AI recommenders interpret raw multi-sentence project descriptions and combine distance penalties with public rating scores to rank optimal matches instantly.
              </p>
            </div>

          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-center text-[11px] text-slate-500 font-mono">
            KaziConnect Architecture • Frontend crafted with pure React Hook/Context logic • Custom mock Axios API sync validation enabled.
          </div>
        </section>

      </main>

      {/* Clean Footer */}
      <footer className="bg-slate-950 text-slate-500 text-xs py-8 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
          <p className="font-bold text-slate-400">
            KaziConnect — The African Local Skills & Escrow Freelance Marketplace
          </p>
          <p className="max-w-xl mx-auto text-[11px]">
            Designed to empower talented individuals with smooth service listings (graphic design, tutoring, editing, coding, voiceover), trust-based escrow payments, and live interactive rating aggregators.
          </p>
          <p className="text-[10px] text-slate-600">
            © 2026 KaziConnect App Labs. Built for rigorous modern stack demonstrations. All simulation funds are fictional.
          </p>
          <p className="text-[10px] text-slate-500 mt-1">
            Developed by Paul Sarfo.
          </p>
        </div>
      </footer>

    </div>
  );
};

export default function App() {
  return (
    <MarketplaceProvider>
      <MainMarketplaceContent />
    </MarketplaceProvider>
  );
}
