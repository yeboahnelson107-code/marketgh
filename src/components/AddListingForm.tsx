import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORIES, LOCATIONS } from '../data/mockData';
import { PlusCircle, Check, AlertCircle } from 'lucide-react';

export const AddListingForm: React.FC = () => {
  const { addFreelancerListing } = useMarketplace();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // Form states demonstrating structured validation control
  const [name, setName] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [category, setCategory] = useState<any>('Graphic Design');
  const [locationCity, setLocationCity] = useState<string>('Lagos');
  const [hourlyRate, setHourlyRate] = useState<number>(25);
  const [bio, setBio] = useState<string>('');
  const [skillsStr, setSkillsStr] = useState<string>('Figma, React, Creative');
  const [avatarUrl, setAvatarUrl] = useState<string>('https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80');

  const [errors, setErrors] = useState<string[]>([]);
  const [successMsg, setSuccessMsg] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrs: string[] = [];

    // Validation checks simulating robust schema validation
    if (!name.trim()) newErrs.push('Full Name is required.');
    if (!title.trim() || title.length < 5) newErrs.push('Professional Title must be at least 5 characters.');
    if (!bio.trim() || bio.length < 15) newErrs.push('Bio description should be at least 15 characters to attract buyers.');
    if (hourlyRate < 5 || hourlyRate > 500) newErrs.push('Hourly rate must be between $5 and $500.');

    if (newErrs.length > 0) {
      setErrors(newErrs);
      return;
    }

    setErrors([]);

    // Extract lat/lng for accurate African discovery proximity mapping
    const locObj = LOCATIONS.find(l => l.city === locationCity) || { country: 'African Hub', lat: 0, lng: 0 };

    addFreelancerListing({
      name,
      avatar: avatarUrl,
      title,
      category,
      location: locationCity,
      country: locObj.country,
      coordinates: { lat: locObj.lat, lng: locObj.lng },
      hourlyRate,
      skills: skillsStr.split(',').map(s => s.trim()).filter(Boolean),
      bio,
      portfolio: [
        {
          title: 'Featured Client Deliverable',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&auto=format&fit=crop&q=80'
        }
      ]
    });

    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
      setIsOpen(false);
      // reset forms
      setName('');
      setTitle('');
      setBio('');
    }, 2000);
  };

  const validCategories = CATEGORIES.filter(c => c !== 'All Categories');

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
      {/* Toggle Bar */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 sm:p-6 bg-slate-50 hover:bg-slate-100/80 transition-colors flex items-center justify-between text-left"
      >
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700 font-bold">
            <PlusCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 sm:text-base">
              Post a New Service Listing
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Offer your skills (graphic design, tutoring, editing, coding, voiceover) to nearby and pan-African buyers.
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          {isOpen ? 'Close Panel ▲' : 'Open Form ▼'}
        </span>
      </button>

      {/* Accordion Content */}
      {isOpen && (
        <form onSubmit={handleSubmit} className="p-6 border-t border-slate-100 space-y-4 bg-white animate-fadeIn">
          
          {errors.length > 0 && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 space-y-1">
              <div className="font-bold flex items-center">
                <AlertCircle className="w-3.5 h-3.5 mr-1 shrink-0" />
                <span>Validation Errors Detected:</span>
              </div>
              <ul className="list-disc list-inside pl-1 space-y-0.5 text-[11px]">
                {errors.map((err, i) => <li key={i}>{err}</li>)}
              </ul>
            </div>
          )}

          {successMsg && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 font-bold flex items-center space-x-2 animate-pulse">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Listing published! Your profile is now visible in the talent directory.</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name / Studio Name *</label>
              <input
                type="text"
                placeholder="e.g. Adebayo Design Lab"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Professional Tagline *</label>
              <input
                type="text"
                placeholder="e.g. Expert Motion Graphics & Brand Identity"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Service Category *</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none font-medium"
              >
                {validCategories.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Location City */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">African Location Hub *</label>
              <select
                value={locationCity}
                onChange={e => setLocationCity(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none font-medium"
              >
                {LOCATIONS.filter(l => l.city !== 'All Locations').map(loc => (
                  <option key={loc.city} value={loc.city}>
                    {loc.city} ({loc.country})
                  </option>
                ))}
              </select>
            </div>

            {/* Rate */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Hourly Rate ($ USD) *</label>
              <input
                type="number"
                min="5"
                max="500"
                value={hourlyRate}
                onChange={e => setHourlyRate(parseInt(e.target.value) || 0)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none font-mono font-bold"
              />
            </div>

            {/* Avatar image preset */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Avatar Stock Portrait URL</label>
              <select
                value={avatarUrl}
                onChange={e => setAvatarUrl(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none text-[11px]"
              >
                <option value="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80">Male Creative Warm Look</option>
                <option value="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80">Female Professional Smiling</option>
                <option value="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80">Male High-Tech Serious</option>
                <option value="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80">Female Vibrant Energy</option>
              </select>
            </div>

          </div>

          {/* Skills */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Skills Tags (comma separated)</label>
            <input
              type="text"
              value={skillsStr}
              onChange={e => setSkillsStr(e.target.value)}
              placeholder="e.g. Logo Design, Illustrator, Voice Editing, Node.js"
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none font-mono"
            />
            <span className="text-[10px] text-slate-400 block mt-0.5">Helps the AI matchmaker recommend you accurately.</span>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Comprehensive Bio & Pitch *</label>
            <textarea
              rows={3}
              value={bio}
              onChange={e => setBio(e.target.value)}
              placeholder="Explain your expertise, fast turnaround times, and adherence to secure escrow guidelines..."
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-lg text-xs transition-all uppercase tracking-wider shadow-sm"
          >
            🚀 Publish Live Service Listing
          </button>

        </form>
      )}
    </div>
  );
};
