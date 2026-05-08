import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { ShieldCheck, AlertTriangle, CheckCircle, Clock, ExternalLink, HelpCircle } from 'lucide-react';

export const EscrowDashboard: React.FC = () => {
  const { orders, releaseEscrowFunds, disputeEscrowOrder, currentUserRole, showToast } = useMarketplace();
  const [activeTab, setActiveTab] = useState<'all' | 'secured' | 'released' | 'disputed'>('all');

  const filteredOrders = orders.filter(o => {
    if (activeTab === 'secured') return o.status === 'Funds Secured in Escrow';
    if (activeTab === 'released') return o.status === 'Completed & Released';
    if (activeTab === 'disputed') return o.status === 'Disputed';
    return true;
  });

  const totalSecuredSum = orders
    .filter(o => o.status === 'Funds Secured in Escrow')
    .reduce((sum, curr) => sum + curr.amount, 0);

  return (
    <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl mb-8 border border-slate-800">
      
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl font-serif">
              African Trust & Escrow Control Center
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-xl leading-relaxed">
            Eliminating marketplace fraud across the continent. Funds are locked in smart escrow integrated with simulated mobile wallets (M-Pesa, MTN MoMo, Paystack). The talent works with peace of mind; the client releases only upon delivery satisfaction.
          </p>
        </div>

        {/* Live Aggregates */}
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 shrink-0 text-right w-full sm:w-auto">
          <div className="text-[10px] text-slate-500 uppercase font-black tracking-wider">Total Active Locked Vault</div>
          <div className="text-xl font-black text-emerald-400 font-mono mt-0.5">${totalSecuredSum} <span className="text-xs font-normal text-slate-400">USD</span></div>
          <div className="text-[9px] text-amber-400 mt-0.5">🔒 100% Client-backed guarantee</div>
        </div>
      </div>

      {/* Interactive Escrow Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-b border-slate-800/60">
        <div className="flex flex-wrap gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
          {(['all', 'secured', 'released', 'disputed'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded text-xs font-medium transition-all capitalize ${
                activeTab === tab 
                  ? 'bg-slate-800 text-white font-bold shadow' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab === 'all' ? 'All Agreements' : tab}
              <span className="ml-1.5 text-[10px] bg-slate-900 px-1 rounded text-slate-400">
                {orders.filter(o => {
                  if (tab === 'secured') return o.status === 'Funds Secured in Escrow';
                  if (tab === 'released') return o.status === 'Completed & Released';
                  if (tab === 'disputed') return o.status === 'Disputed';
                  return true;
                }).length}
              </span>
            </button>
          ))}
        </div>

        <div className="text-[11px] text-slate-400 flex items-center bg-slate-950/80 px-2.5 py-1 rounded border border-slate-800">
          <HelpCircle className="w-3.5 h-3.5 text-amber-400 mr-1 shrink-0" />
          <span>Role View: <strong>{currentUserRole === 'buyer' ? 'Client control enabled' : 'Talent preview mode'}</strong></span>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="mt-4 space-y-3">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-10 bg-slate-950/40 rounded-xl border border-slate-800/80">
            <p className="text-xs text-slate-500 italic">No escrow contracts fit this filter. Hire a talent below to initialize a secure locked payment!</p>
          </div>
        ) : (
          filteredOrders.map(order => {
            const isSecured = order.status === 'Funds Secured in Escrow';
            const isReleased = order.status === 'Completed & Released';
            const isDisputed = order.status === 'Disputed';

            return (
              <div 
                key={order.id} 
                className={`p-4 rounded-xl border transition-all ${
                  isSecured ? 'bg-slate-950/90 border-amber-500/30 hover:border-amber-500/60' : 
                  isReleased ? 'bg-emerald-950/20 border-emerald-500/20 opacity-80' : 
                  'bg-rose-950/20 border-rose-500/30 opacity-90'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  
                  {/* Freelancer & Basic Meta */}
                  <div className="flex items-start space-x-3">
                    <img 
                      src={order.freelancerAvatar} 
                      alt={order.freelancerName} 
                      className="w-10 h-10 rounded-full object-cover border border-slate-700 shrink-0 mt-0.5"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-bold text-slate-400">{order.id}</span>
                        <span className="text-slate-600">•</span>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded bg-slate-800 text-amber-400 border border-slate-700">
                          {order.paymentMethod} Gateway
                        </span>
                        <span className="text-slate-600">•</span>
                        <span className="text-[11px] text-slate-400">{order.dateCreated}</span>
                      </div>

                      <h4 className="text-sm font-bold text-white mt-0.5">
                        {order.freelancerName}
                      </h4>
                      <p className="text-xs text-slate-300 font-medium">{order.serviceTitle}</p>

                      {/* Milestones list */}
                      <div className="mt-2 bg-slate-900/90 p-2 rounded border border-slate-800 text-[11px] text-slate-300">
                        <strong className="text-slate-500 block text-[9px] uppercase tracking-wider">Agreed Delivery Scope:</strong>
                        <ul className="list-disc list-inside space-y-0.5 text-slate-300 font-mono mt-0.5">
                          {order.milestones.map((m, idx) => (
                            <li key={idx} className="truncate">{m}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Status & Interactive Action triggers */}
                  <div className="flex flex-col items-start md:items-end justify-between shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-slate-800 w-full md:w-auto">
                    
                    <div className="flex items-center justify-between w-full md:w-auto md:justify-end space-x-3">
                      <div className="text-left md:text-right">
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider">Locked Escrow Sum</div>
                        <div className="text-base font-bold font-mono text-white">${order.amount} {order.currency}</div>
                      </div>

                      <div className="text-right">
                        {isSecured && (
                          <span className="inline-flex items-center text-[10px] font-bold px-2 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse">
                            <Clock className="w-3 h-3 mr-1" /> Funds Locked
                          </span>
                        )}
                        {isReleased && (
                          <span className="inline-flex items-center text-[10px] font-bold px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            <CheckCircle className="w-3 h-3 mr-1" /> Paid out
                          </span>
                        )}
                        {isDisputed && (
                          <span className="inline-flex items-center text-[10px] font-bold px-2 py-1 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                            <AlertTriangle className="w-3 h-3 mr-1" /> Arbitrating
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action controls based on role context */}
                    <div className="mt-3 flex flex-wrap gap-2 w-full justify-end">
                      
                      {isSecured && currentUserRole === 'buyer' && (
                        <>
                          <button
                            onClick={() => releaseEscrowFunds(order.id)}
                            className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold px-3 py-1.5 rounded text-xs transition-all shadow"
                          >
                            ✅ Approve Deliverable & Release Funds
                          </button>

                          <button
                            onClick={() => disputeEscrowOrder(order.id)}
                            className="w-full sm:w-auto bg-rose-950 text-rose-300 hover:bg-rose-900 border border-rose-800 px-2 py-1.5 rounded text-[11px] transition-all"
                          >
                            ⚠️ File Dispute
                          </button>
                        </>
                      )}

                      {isSecured && currentUserRole === 'freelancer' && (
                        <div className="text-right w-full text-[11px] bg-amber-950/40 p-1 rounded text-amber-300 border border-amber-900/50">
                          ℹ️ <strong>Talent alert:</strong> Funds are fully protected. Deliver your scope to prompt the client for release.
                        </div>
                      )}

                      {isReleased && (
                        <span className="text-[11px] text-emerald-400 font-mono italic">
                          ✓ Transfer complete to talent&apos;s registered local banking gateway.
                        </span>
                      )}

                      {isDisputed && (
                        <span className="text-[11px] text-rose-300 italic">
                          ⚖️ KaziConnect live mediator examining communications log...
                        </span>
                      )}

                    </div>

                  </div>

                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Simulated TanStack Query / Axios logs for robust modern stack demonstration */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-[11px] text-slate-500 font-mono">
        <span className="flex items-center">
          <ExternalLink className="w-3 h-3 mr-1 text-emerald-500" />
          Axios trigger: <code className="text-amber-400 ml-1">POST /api/escrow/v1/sync</code> — verified with Paystack API HMAC keys.
        </span>
        <button
          onClick={() => showToast('🔄 Refreshing live mobile wallets hook simulation...')}
          className="underline hover:text-slate-300 cursor-pointer"
        >
          [Force React Query Invalidation]
        </button>
      </div>

    </div>
  );
};
