import React, { createContext, useContext, useState, useEffect } from 'react';
import { Freelancer, EscrowOrder, INITIAL_FREELANCERS, INITIAL_ORDERS } from '../data/mockData';

interface MarketplaceContextType {
  freelancers: Freelancer[];
  orders: EscrowOrder[];
  currentUserRole: 'buyer' | 'freelancer';
  walletBalance: number;
  buyerCity: string;
  buyerCoords: { lat: number; lng: number };
  toastMessage: string | null;
  showToast: (msg: string) => void;
  toggleUserRole: () => void;
  addFreelancerListing: (newFreelancer: Omit<Freelancer, 'id' | 'rating' | 'reviewsCount' | 'completedJobs' | 'verified' | 'reviews'>) => void;
  initiateEscrowOrder: (freelancerId: string, amount: number, paymentMethod: EscrowOrder['paymentMethod'], customNotes: string) => void;
  releaseEscrowFunds: (orderId: string) => void;
  disputeEscrowOrder: (orderId: string) => void;
  addReview: (freelancerId: string, rating: number, comment: string, authorName: string) => void;
  setBuyerCityLocation: (city: string, lat: number, lng: number) => void;
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load from localStorage if present, else use initial data
  const [freelancers, setFreelancers] = useState<Freelancer[]>(() => {
    const saved = localStorage.getItem('kazi_freelancers');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_FREELANCERS;
  });

  const [orders, setOrders] = useState<EscrowOrder[]>(() => {
    const saved = localStorage.getItem('kazi_orders');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_ORDERS;
  });

  const [currentUserRole, setCurrentUserRole] = useState<'buyer' | 'freelancer'>('buyer');
  const [walletBalance, setWalletBalance] = useState<number>(2450); // Simulated safe wallet escrow funding source
  const [buyerCity, setBuyerCity] = useState<string>('Lagos');
  const [buyerCoords, setBuyerCoords] = useState<{ lat: number; lng: number }>({ lat: 6.5244, lng: 3.3792 });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist state
  useEffect(() => {
    localStorage.setItem('kazi_freelancers', JSON.stringify(freelancers));
  }, [freelancers]);

  useEffect(() => {
    localStorage.setItem('kazi_orders', JSON.stringify(orders));
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const toggleUserRole = () => {
    const nextRole = currentUserRole === 'buyer' ? 'freelancer' : 'buyer';
    setCurrentUserRole(nextRole);
    showToast(`Switched view to ${nextRole === 'buyer' ? 'Client (Buyer)' : 'Talent (Freelancer)'} mode`);
  };

  const setBuyerCityLocation = (city: string, lat: number, lng: number) => {
    setBuyerCity(city);
    setBuyerCoords({ lat, lng });
    showToast(`Set your discovery origin to ${city === 'All Locations' ? 'Global Pan-Africa' : city}`);
  };

  const addFreelancerListing = (data: Omit<Freelancer, 'id' | 'rating' | 'reviewsCount' | 'completedJobs' | 'verified' | 'reviews'>) => {
    const newId = 'f-' + Date.now();
    const fullFreelancer: Freelancer = {
      ...data,
      id: newId,
      rating: 5.0, // Initial default 5 stars for new talent encouragement
      reviewsCount: 1,
      completedJobs: 0,
      verified: true, // Auto-verify for demo convenience
      reviews: [
        {
          id: 'r-init-' + Date.now(),
          author: 'KaziConnect Admin Verification',
          rating: 5,
          comment: 'Identity and skill portfolio verified successfully. Ready to receive secure escrow jobs.',
          date: new Date().toISOString().split('T')[0]
        }
      ]
    };

    setFreelancers(prev => [fullFreelancer, ...prev]);
    showToast(`🎉 Listing published successfully! You are now discoverable.`);
  };

  const initiateEscrowOrder = (freelancerId: string, amount: number, paymentMethod: EscrowOrder['paymentMethod'], customNotes: string) => {
    const targetFreelancer = freelancers.find(f => f.id === freelancerId);
    if (!targetFreelancer) return;

    if (walletBalance < amount) {
      showToast('❌ Insufficient simulation funds in your wallet. Please top up or decrease amount.');
      return;
    }

    // Deduct from wallet to secure in Escrow
    setWalletBalance(prev => prev - amount);

    const newOrder: EscrowOrder = {
      id: 'escrow-' + Math.floor(1000 + Math.random() * 9000),
      freelancerId: targetFreelancer.id,
      freelancerName: targetFreelancer.name,
      freelancerAvatar: targetFreelancer.avatar,
      serviceTitle: targetFreelancer.title,
      buyerName: 'You (Demo Client)',
      amount,
      currency: 'USD',
      status: 'Funds Secured in Escrow',
      dateCreated: new Date().toISOString().split('T')[0],
      milestones: [customNotes || 'Complete agreed scope of service', 'Final deliverables submission'],
      paymentMethod
    };

    setOrders(prev => [newOrder, ...prev]);
    showToast(`🔒 Escrow funded via ${paymentMethod}! $${amount} secured in safe-holding.`);
  };

  const releaseEscrowFunds = (orderId: string) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        // Increment freelancer's completed jobs count
        setFreelancers(fList => fList.map(f => {
          if (f.id === order.freelancerId) {
            return { ...f, completedJobs: f.completedJobs + 1 };
          }
          return f;
        }));
        return { ...order, status: 'Completed & Released' };
      }
      return order;
    }));
    showToast('✅ Funds Released to Freelancer! Order completed.');
  };

  const disputeEscrowOrder = (orderId: string) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        return { ...order, status: 'Disputed' };
      }
      return order;
    }));
    showToast('⚠️ Escrow frozen. KaziConnect arbitration team notified.');
  };

  const addReview = (freelancerId: string, rating: number, comment: string, authorName: string) => {
    setFreelancers(prev => prev.map(f => {
      if (f.id === freelancerId) {
        const newReview = {
          id: 'rev-' + Date.now(),
          author: authorName || 'Anonymous Buyer',
          rating,
          comment,
          date: new Date().toISOString().split('T')[0]
        };
        const updatedReviews = [newReview, ...f.reviews];
        const newTotalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length;
        
        return {
          ...f,
          reviews: updatedReviews,
          reviewsCount: updatedReviews.length,
          rating: parseFloat(newTotalRating.toFixed(1))
        };
      }
      return f;
    }));
    showToast('⭐ Thank you! Your review updates their marketplace reputation instantly.');
  };

  return (
    <MarketplaceContext.Provider
      value={{
        freelancers,
        orders,
        currentUserRole,
        walletBalance,
        buyerCity,
        buyerCoords,
        toastMessage,
        showToast,
        toggleUserRole,
        addFreelancerListing,
        initiateEscrowOrder,
        releaseEscrowFunds,
        disputeEscrowOrder,
        addReview,
        setBuyerCityLocation
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};
