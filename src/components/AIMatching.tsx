import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { AI_PRESET_QUERIES, Freelancer } from '../data/mockData';
import { Sparkles, Brain, ArrowRight, Zap } from 'lucide-react';

interface AIMatchingProps {
  onSelectFreelancer: (id: string) => void;
}

// Haversine helper to compute distance in km
const computeDistanceKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  if (lat1 === 0 && lon1 === 0) return 0; // Universal or unset
  const R = 6371; // Earth radius km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
};

export const AIMatching: React.FC<AIMatchingProps> = ({ onSelectFreelancer }) => {
  const { freelancers, buyerCoords, showToast } = useMarketplace();
  const [customQuery, setCustomQuery] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [matchResult, setMatchResult] = useState<{
    freelancer: Freelancer;
    score: number;
    distance: number;
    rationale: string;
  } | null>(null);

  const handleRunAiMatch = (textToAnalyze: string) => {
    if (!textToAnalyze.trim()) {
      showToast('⚠️ Please provide a brief project description or select a preset.');
      return;
    }

    setIsAnalyzing(true);
    setMatchResult(null);

    // Simulate AI inference delay for great UI feedback
    setTimeout(() => {
      const lowerQuery = textToAnalyze.toLowerCase();

      // Simple but clever scoring algorithm
      let bestScore = -1;
      let bestMatch: Freelancer | null = null;
      let bestRationale = '';
      let bestDist = 0;

      freelancers.forEach((f) => {
        let currentScore = 50; // base score

        // Category match bonus
        if (lowerQuery.includes(f.category.toLowerCase())) {
          currentScore += 25;
        }

        // Skill keywords match bonus
        let matchedSkillsCount = 0;
        f.skills.forEach(skill => {
          if (lowerQuery.includes(skill.toLowerCase())) {
            matchedSkillsCount++;
            currentScore += 10;
          }
        });

        // Rating modifier
        currentScore += (f.rating - 4.0) * 10;

        // Proximity calculation
        const dist = computeDistanceKm(buyerCoords.lat, buyerCoords.lng, f.coordinates.lat, f.coordinates.lng);
        // Reward closer proximity slightly, or penalize extreme distance
        if (dist <= 50) {
          currentScore += 15; // Local talent bonus
        } else if (dist <= 500) {
          currentScore += 5;
        }

        if (currentScore > bestScore) {
          bestScore = currentScore;
          bestMatch = f;
          bestDist = dist;

          const skillMentions = matchedSkillsCount > 0 ? `matches ${matchedSkillsCount} required key skills` : `fits the ${f.category} profile`;
          const locStatus = dist === 0 ? 'in your exact local hub area' : `${dist}km from your active origin`;
          bestRationale = `Recommended based on ${f.rating}★ rating, ${skillMentions}, and strategic proximity (${locStatus}). Guaranteed secure release via Escrow protection.`;
        }
      });

      const foundGuy = bestMatch as unknown as Freelancer | null;
      if (foundGuy) {
        setMatchResult({
          freelancer: foundGuy,
          score: Math.min(99, Math.round(bestScore)),
          distance: bestDist,
          rationale: bestRationale
        });
        showToast(`✨ AI matching completed! Discovered top match: ${foundGuy.name}`);
      } else {
        showToast('⚠️ No strong matches found. Trying default suggestion.');
      }
      setIsAnalyzing(false);
    }, 1200);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-xl mb-8 border border-indigo-500/30">
      <div className="flex items-start space-x-3">
        <div className="p-2.5 bg-amber-500 rounded-xl text-slate-950 font-bold shrink-0 shadow-md">
          <Brain className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-base font-bold tracking-tight sm:text-lg text-white">
              AI Talent Matchmaker
            </h3>
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded shadow">
              Instant
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-0.5 leading-relaxed max-w-2xl">
            Describe your requirement or click a preset request. Our neural recommendation engine maps context, skills, star ratings, and geographical proximity to suggest the most qualified pan-African expert.
          </p>
        </div>
      </div>

      {/* Inputs and Presets */}
      <div className="mt-5 space-y-4">
        
        {/* Presets pills */}
        <div>
          <span className="block text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1.5">
            Click an inquiry preset:
          </span>
          <div className="flex flex-wrap gap-2">
            {AI_PRESET_QUERIES.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCustomQuery(preset.text);
                  handleRunAiMatch(preset.text);
                }}
                className="bg-white/10 hover:bg-white/20 text-xs text-slate-200 px-3 py-1.5 rounded-lg border border-white/5 transition-all text-left flex items-center space-x-1"
              >
                <span>{preset.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Custom prompt textarea */}
        <div className="relative">
          <textarea
            rows={2}
            placeholder="Type your precise project needs here (e.g. 'Looking for a brilliant Flutter engineer in Kigali to design USSD offline workflows')..."
            value={customQuery}
            onChange={(e) => setCustomQuery(e.target.value)}
            className="w-full bg-slate-950/80 text-slate-100 placeholder-slate-500 text-xs rounded-xl p-3 border border-indigo-500/40 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <button
            onClick={() => handleRunAiMatch(customQuery)}
            disabled={isAnalyzing}
            className="absolute right-3 bottom-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold px-4 py-1.5 rounded-lg text-xs transition-all shadow flex items-center space-x-1 disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <Sparkles className="w-3.5 h-3.5 animate-spin mr-1" />
                <span>Computing...</span>
              </>
            ) : (
              <>
                <Zap className="w-3.5 h-3.5 fill-slate-950" />
                <span>Run AI Match</span>
              </>
            )}
          </button>
        </div>

      </div>

      {/* Result Display Box */}
      {isAnalyzing && (
        <div className="mt-4 p-4 rounded-xl bg-slate-950/50 border border-slate-800 text-center animate-pulse">
          <p className="text-xs text-amber-400 font-mono">
            🧠 Parsing semantics... matching category taxonomy... evaluating African coordinates proximity...
          </p>
        </div>
      )}

      {matchResult && !isAnalyzing && (
        <div className="mt-4 bg-emerald-950/60 rounded-xl p-4 border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fadeIn">
          
          <div className="flex items-start space-x-3">
            <img 
              src={matchResult.freelancer.avatar} 
              alt={matchResult.freelancer.name} 
              className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shrink-0"
            />
            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-emerald-500 text-slate-950 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                  {matchResult.score}% Compatibility Match
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  📍 Proximity: {matchResult.distance === 0 ? 'Local' : `${matchResult.distance} km away`}
                </span>
              </div>
              
              <h4 className="text-sm font-bold text-white mt-0.5">
                {matchResult.freelancer.name} <span className="text-amber-400 text-xs font-normal">({matchResult.freelancer.title})</span>
              </h4>
              
              <p className="text-[11px] text-slate-300 mt-1 italic bg-black/30 p-2 rounded border border-white/5">
                &ldquo;{matchResult.rationale}&rdquo;
              </p>
            </div>
          </div>

          <button
            onClick={() => onSelectFreelancer(matchResult.freelancer.id)}
            className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs transition-all flex items-center justify-center space-x-1 shrink-0 shadow"
          >
            <span>View Talent Profile</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

        </div>
      )}

    </div>
  );
};
