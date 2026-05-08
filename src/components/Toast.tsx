import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Bell } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toastMessage } = useMarketplace();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-slate-900 text-white p-4 rounded-xl shadow-2xl border-l-4 border-amber-500 animate-bounce flex items-start space-x-3 text-sm">
      <div className="bg-amber-500/10 p-1.5 rounded-lg text-amber-400 shrink-0">
        <Bell className="w-5 h-5" />
      </div>
      <div>
        <div className="font-bold text-xs text-amber-400 tracking-wider uppercase">Live Action Alert</div>
        <p className="text-slate-200 mt-0.5 leading-relaxed">{toastMessage}</p>
      </div>
    </div>
  );
};
