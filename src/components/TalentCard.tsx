import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Freelancer } from '../data/mockData';
import { Star, MapPin, Briefcase, Award, CheckCircle, ChevronDown, ChevronUp, MessageSquarePlus } from 'lucide-react';

interface TalentCardProps {
  freelancer: Freelancer;
  buyerCoords: { lat: number; lng: number };
}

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

export const TalentCard: React.FC<TalentCardProps> = ({ freelancer, buyerCoords }) => {
  const { initiateEscrowOrder, addReview, currentUserRole, showToast } = useMarketplace();
  const [showReviews, setShowReviews] = useState<boolean>(false);
  const [showHirePanel, setShowHirePanel] = useState<boolean>(false);

  // Escrow initialization controls
  const [escrowAmount, setEscrowAmount] = useState<number>(freelancer.hourlyRate * 10 || 150);
  const [paymentMethod, setPaymentMethod] = useState<any>('Paystack');
  const [scopeNotes, setScopeNotes] = useState<string>(`Deliver core ${freelancer.category.toLowerCase()} assets as requested`);

  // Review submission controls
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState<string>('');
  const [newAuthor, setNewAuthor] = useState<string>('');

  const distance = computeDistanceKm(buyerCoords.lat, buyerCoords.lng, freelancer.coordinates.lat, freelancer.coordinates.lng);

  const handleHireSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUserRole !== 'buyer') {
      showToast('⚠️ Please switch to "Client (Buyer)" view at the top right to fund escrow contracts!');
      return;
    }
    
    if (escrowAmount <= 0) {
      showToast('❌ Deposit amount must be greater than zero.');
      return;
    }

    initiateEscrowOrder(freelancer.id, escrowAmount, paymentMethod, scopeNotes);
    setShowHirePanel(false);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) {
      showToast('⚠️ Please write a brief review comment.');
      return;
    }

    addReview(freelancer.id, newRating, newComment, newAuthor || 'Verified African Buyer');
    setNewComment('');
    setNewAuthor('');
    setShowReviews(true);
  };

  // Determine category badge aesthetic colors
  const getCatBadge = (cat: string) => {
    switch(cat) {
      case 'Coding': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Graphic Design': return 'bg-pink-50 text-pink-700 border-pink-200';
      case 'Voiceover': return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'Tutoring': return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      default: return 'bg-purple-50 text-purple-700 border-purple-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden">
      
      {/* Top Card content */}
      <div className="p-5">
        
        {/* Header row: Avatar, Name, Verified, Rating */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start space-x-3">
            <div className="relative">
              <img 
                src={freelancer.avatar} 
                alt={freelancer.name} 
                className="w-14 h-14 rounded-full object-cover border-2 border-amber-500 shadow-sm"
              />
              {freelancer.verified && (
                <span 
                  title="Verified talent ID"
                  className="absolute bottom-0 right-0 bg-emerald-500 text-white rounded-full p-0.5 border-2 border-white"
                >
                  <CheckCircle className="w-3 h-3 text-white fill-white" />
                </span>
              )}
            </div>

            <div>
              <div className="flex items-center space-x-1.5">
                <h3 className="text-base font-bold text-slate-900 leading-tight">
                  {freelancer.name}
                </h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getCatBadge(freelancer.category)}`}>
                  {freelancer.category}
                </span>
              </div>
              
              <p className="text-xs text-slate-600 font-medium mt-0.5 line-clamp-1">
                {freelancer.title}
              </p>

              {/* Location details */}
              <div className="flex items-center space-x-2 text-xs text-slate-500 mt-1">
                <MapPin className="w-3 h-3 text-rose-600 shrink-0" />
                <span className="font-bold text-slate-700">{freelancer.location}, {freelancer.country}</span>
                <span>•</span>
                <span className="font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded font-bold">
                  {distance === 0 ? 'Local Proximity' : `${distance} km away`}
                </span>
              </div>
            </div>
          </div>

          {/* Pricing indicator right side */}
          <div className="text-right shrink-0 bg-slate-50 p-2 rounded-xl border border-slate-100">
            <div className="text-[10px] uppercase font-bold text-slate-400">Rate</div>
            <div className="text-base font-black text-slate-900 font-mono">${freelancer.hourlyRate}<span className="text-xs font-normal text-slate-500">/hr</span></div>
          </div>
        </div>

        {/* Reputation Row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 bg-amber-50/50 p-2 rounded-lg border border-amber-200/50 text-xs">
          <div className="flex items-center text-amber-700 font-bold">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 mr-1" />
            <span>{freelancer.rating}</span>
            <span className="text-slate-500 font-normal ml-1">({freelancer.reviewsCount} reviews)</span>
          </div>
          
          <div className="flex items-center text-slate-600">
            <Briefcase className="w-3.5 h-3.5 text-slate-400 mr-1" />
            <span><strong>{freelancer.completedJobs}</strong> jobs completed</span>
          </div>

          {freelancer.verified && (
            <div className="flex items-center text-emerald-700 text-[11px]">
              <Award className="w-3.5 h-3.5 text-emerald-600 mr-0.5" />
              <span>Identity Secure</span>
            </div>
          )}
        </div>

        {/* Bio */}
        <p className="text-xs text-slate-600 mt-3 leading-relaxed line-clamp-3">
          {freelancer.bio}
        </p>

        {/* Skills Tag Pills */}
        <div className="mt-3 flex flex-wrap gap-1">
          {freelancer.skills.map((skill) => (
            <span 
              key={skill} 
              className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200/60 font-mono"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Portfolio Previews */}
        {freelancer.portfolio && freelancer.portfolio.length > 0 && (
          <div className="mt-4">
            <span className="text-[10px] uppercase font-black tracking-wider text-slate-400 block mb-1">
              Sample Deliverables / Work Portfolio
            </span>
            <div className="grid grid-cols-2 gap-2">
              {freelancer.portfolio.map((item, idx) => (
                <div key={idx} className="group relative rounded-lg overflow-hidden border border-slate-200 bg-slate-50 aspect-video">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-90 flex items-end p-1.5">
                    <span className="text-[9px] text-white font-bold truncate leading-none">
                      {item.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Bottom Action Area: Hire Panel & Review submissions */}
      <div className="bg-slate-50 border-t border-slate-100 p-4 space-y-3">
        
        {/* Main interactive triggers */}
        <div className="flex items-center gap-2">
          
          <button
            onClick={() => {
              setShowHirePanel(!showHirePanel);
              if (showReviews) setShowReviews(false);
            }}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1 uppercase tracking-wider shadow-sm ${
              showHirePanel
                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                : 'bg-amber-500 hover:bg-amber-600 text-slate-950'
            }`}
          >
            <span>{showHirePanel ? 'Cancel Escrow ▲' : '🔒 Hire via Escrow ▼'}</span>
          </button>

          <button
            onClick={() => {
              setShowReviews(!showReviews);
              if (showHirePanel) setShowHirePanel(false);
            }}
            className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center space-x-1 shrink-0"
          >
            <MessageSquarePlus className="w-3.5 h-3.5 text-slate-500" />
            <span>Reviews ({freelancer.reviewsCount})</span>
            {showReviews ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

        </div>

        {/* HIRE ESCROW WORKFLOW DROPDOWN PANEL */}
        {showHirePanel && (
          <form onSubmit={handleHireSubmit} className="bg-white p-3 rounded-xl border border-amber-200/80 shadow-inner space-y-3 animate-fadeIn">
            <div className="text-[11px] bg-amber-50 p-2 rounded text-amber-900 border border-amber-200">
              ⚡ <strong>Simulated Safe Deposit:</strong> Money stays locked in KaziConnect Holding Vault until you approve the deliverables.
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-0.5 text-[10px]">Lock Sum ($ USD)</label>
                <input
                  type="number"
                  min="5"
                  max="5000"
                  value={escrowAmount}
                  onChange={e => setEscrowAmount(parseInt(e.target.value) || 0)}
                  className="w-full p-1.5 bg-slate-50 border border-slate-300 rounded text-xs font-mono font-bold outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-0.5 text-[10px]">African Gateway</label>
                <select
                  value={paymentMethod}
                  onChange={e => setPaymentMethod(e.target.value as any)}
                  className="w-full p-1.5 bg-slate-50 border border-slate-300 rounded text-xs outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                >
                  <option value="Paystack">Paystack (NG/GH/ZA)</option>
                  <option value="M-Pesa">M-Pesa (Kenya/TZ)</option>
                  <option value="MTN MoMo">MTN MoMo (Uganda/RW)</option>
                  <option value="Flutterwave">Flutterwave (Pan-Africa)</option>
                  <option value="Orange Money">Orange Money (West Africa)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-0.5 text-[10px]">Agreed Milestones & Notes</label>
              <textarea
                rows={2}
                value={scopeNotes}
                onChange={e => setScopeNotes(e.target.value)}
                placeholder="List exactly what needs to be delivered to warrant funds release..."
                className="w-full p-1.5 bg-slate-50 border border-slate-300 rounded text-[11px] outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-slate-950 hover:bg-slate-900 text-amber-400 font-bold py-1.5 rounded text-xs transition-colors uppercase tracking-wider"
            >
              Secure Funds & Open Agreement
            </button>
          </form>
        )}

        {/* RATINGS & REVIEWS INTERACTIVE PANEL */}
        {showReviews && (
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-inner space-y-4 animate-fadeIn text-xs">
            
            {/* List existing reviews */}
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block border-b pb-1">
                Verified Client Feedback
              </span>
              
              {freelancer.reviews.map((rev) => (
                <div key={rev.id} className="bg-slate-50 p-2 rounded border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800 text-[11px]">{rev.author}</span>
                    <span className="bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded font-bold text-[10px]">
                      {rev.rating} ★
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px] mt-1 italic">&ldquo;{rev.comment}&rdquo;</p>
                  <div className="text-[9px] text-slate-400 text-right mt-0.5">{rev.date}</div>
                </div>
              ))}
            </div>

            {/* Submit a new review form */}
            <form onSubmit={handleReviewSubmit} className="pt-2 border-t border-slate-200 space-y-2 bg-slate-50/50 p-2 rounded-lg">
              <span className="font-bold text-slate-700 text-[11px] block text-emerald-800">
                ✍️ Leave a Public Review
              </span>
              
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-slate-600">Assign Rating:</label>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      type="button"
                      key={starVal}
                      onClick={() => setNewRating(starVal)}
                      className={`px-1.5 py-0.5 rounded text-xs font-bold ${
                        newRating >= starVal ? 'bg-amber-500 text-slate-950' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {starVal}★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Your Name / Studio Name"
                  value={newAuthor}
                  onChange={e => setNewAuthor(e.target.value)}
                  className="w-full p-1 bg-white border border-slate-300 rounded text-[11px] outline-none"
                />
              </div>

              <div>
                <textarea
                  rows={2}
                  required
                  placeholder="Describe your satisfaction, turnaround speed, or quality..."
                  value={newComment}
                  onChange={e => setNewComment(e.target.value)}
                  className="w-full p-1 bg-white border border-slate-300 rounded text-[11px] outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-slate-800 hover:bg-slate-900 text-white font-medium py-1 rounded text-[11px] transition-colors"
              >
                Submit Verified Review Score
              </button>
            </form>

          </div>
        )}

      </div>

    </div>
  );
};
