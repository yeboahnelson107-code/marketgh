import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { ShieldCheck, Wallet, UserCheck, Sparkles, Globe2 } from 'lucide-react';

export const Header: React.FC = () => {
  const { currentUserRole, toggleUserRole, walletBalance, showToast } = useMarketplace();

  const handleSimulatedTopup = () => {
    showToast('💳 Simulated top-up triggered via Paystack/M-Pesa API sandbox.');
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-900 text-white border-b border-amber-500/30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Info */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-amber-500 via-orange-600 to-emerald-500 p-2.5 rounded-xl shadow-inner flex items-center justify-center text-white font-black text-xl tracking-tighter">
              <span>KC</span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl font-serif">
                  Kazi<span className="text-amber-400 font-sans tracking-normal font-extrabold">Connect</span>
                </h1>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  <ShieldCheck className="w-3 h-3 mr-1 text-emerald-400" /> Escrow Safe
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block font-mono">
                African Local Skills & Trust Marketplace
              </p>
            </div>
          </div>

          {/* Center Info / Simulated Auth Badge */}
          <div className="hidden lg:flex items-center space-x-2 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700 text-xs text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Simulated Auth: <strong>Firebase / Clerk Secure Session</strong></span>
            <span className="text-slate-500">|</span>
            <span className="text-amber-400">Axios API Ready</span>
          </div>

          {/* Wallet & Interactive Role Switcher */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* Wallet indicator */}
            <div className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 flex items-center space-x-2 text-xs sm:text-sm">
              <Wallet className="w-4 h-4 text-amber-400" />
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider leading-none">Safe Balance</div>
                <div className="font-bold text-emerald-400 font-mono">${walletBalance}</div>
              </div>
              <button 
                onClick={handleSimulatedTopup}
                title="Simulate adding deposit funds"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 p-1 rounded font-bold text-[10px] uppercase tracking-tighter ml-1 transition-colors"
              >
                +TopUp
              </button>
            </div>

            {/* Role Switcher Button */}
            <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex items-center">
              <button
                onClick={toggleUserRole}
                className={`px-3 py-1.5 rounded-lg font-medium text-xs sm:text-sm transition-all flex items-center space-x-1.5 ${
                  currentUserRole === 'buyer'
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Buyer View</span>
              </button>

              <button
                onClick={toggleUserRole}
                className={`px-3 py-1.5 rounded-lg font-medium text-xs sm:text-sm transition-all flex items-center space-x-1.5 ${
                  currentUserRole === 'freelancer'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 shadow font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Talent View</span>
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* Mini info bar showing the current user context */}
      <div className="bg-slate-950 px-4 py-1.5 text-center text-xs text-slate-300 border-t border-slate-800 flex flex-wrap items-center justify-center gap-2">
        <span>You are browsing as:</span>
        <strong className="text-amber-400 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
          {currentUserRole === 'buyer' ? '💼 Demo Client (Hiring talent & funding escrow)' : '🛠️ Demo Freelancer (Offering services & claiming releases)'}
        </strong>
        <span className="text-slate-600">|</span>
        <span className="text-emerald-400 flex items-center">
          <Globe2 className="w-3 h-3 mr-1 inline" /> 
          Pan-African Proximity Discovery Activated
        </span>
      </div>
    </header>
  );
};
