
import React from 'react';
import { User, MarketplaceItem } from '../types';
import { X, ShieldCheck, Award, Activity, ShoppingBag, Fingerprint } from 'lucide-react';

interface PublicProfileProps {
  user: User;
  onClose: () => void;
  allMarketItems: MarketplaceItem[];
}

const PublicProfile: React.FC<PublicProfileProps> = ({ user, onClose, allMarketItems }) => {
  const soldItems = allMarketItems.filter(item => user.soldItemIds.includes(item.id));
  const purchasedItems = allMarketItems.filter(item => user.purchasedItemIds.includes(item.id));

  return (
    <div className="fixed inset-0 z-[150] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 md:p-6" onClick={onClose}>
      <div 
        className="bg-[#0a0a0a] w-full max-w-5xl h-[85vh] rounded-[2rem] md:rounded-[3rem] border border-red-900/30 shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 md:p-8 bg-neutral-950 border-b border-red-900/20 flex justify-between items-center shrink-0">
          <div className="flex items-center space-x-3 md:space-x-4">
             <ShieldCheck className="text-red-900 w-6 h-6 md:w-8 md:h-8" />
             <h2 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tighter">Identity Inspection</h2>
          </div>
          <button onClick={onClose} className="p-3 md:p-4 bg-neutral-900 hover:bg-red-900 rounded-full transition-all text-white shadow-xl">
            <X size={20} className="md:w-6 md:h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-12 space-y-8 md:space-y-12">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-[2rem] md:rounded-[3rem] border-4 border-red-900/20 shadow-2xl overflow-hidden bg-neutral-900 flex items-center justify-center shrink-0">
               {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} /> : <Activity size={48} className="text-neutral-800 md:w-16 md:h-16" />}
            </div>
            <div className="text-center md:text-left">
              {/* Responsive Name Text */}
              <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase italic leading-none mb-2 md:mb-4">{user.name}</h1>
              <p className="text-red-500 font-black text-base md:text-xl uppercase tracking-tighter italic opacity-80 mb-6">{user.university}</p>
              <div className="flex flex-wrap gap-3 md:gap-4 justify-center md:justify-start">
                 <div className="bg-neutral-900 px-4 py-2 md:px-6 md:py-3 rounded-xl border border-red-900/20 flex items-center space-x-2 md:space-x-3">
                    <Award className="text-red-500 w-4 h-4 md:w-5 md:h-5" />
                    <span className="text-xs md:text-sm font-black text-white">{user.points} KARMA</span>
                 </div>
                 <div className="bg-neutral-900 px-4 py-2 md:px-6 md:py-3 rounded-xl border border-red-900/20 flex items-center space-x-2 md:space-x-3">
                    <ShieldCheck className="text-red-500 w-4 h-4 md:w-5 md:h-5" />
                    <span className="text-xs md:text-sm font-black text-white">{user.trustScore} TRUST</span>
                 </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            <div className="pearl-glass p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-red-900/10">
               <h3 className="text-lg md:text-xl font-black text-white mb-6 md:mb-8 flex items-center gap-4 uppercase italic underline decoration-red-900 decoration-4 underline-offset-8">
                  <Fingerprint size={24} className="text-red-900" /> Bio Credentials
               </h3>
               <div className="space-y-4 md:space-y-6">
                  <div className="flex justify-between items-center py-3 md:py-4 border-b border-neutral-900">
                     <span className="text-[10px] md:text-xs font-black text-neutral-600 uppercase italic">Academic Branch</span>
                     <span className="text-xs md:text-sm font-bold text-neutral-200 uppercase">{user.branch || 'Undisclosed'}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 md:py-4 border-b border-neutral-900">
                     <span className="text-[10px] md:text-xs font-black text-neutral-600 uppercase italic">Year Level</span>
                     <span className="text-xs md:text-sm font-bold text-neutral-200 uppercase">Year {user.year}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 md:py-4 border-b border-neutral-900">
                     <span className="text-[10px] md:text-xs font-black text-neutral-600 uppercase italic">Residency</span>
                     <span className="text-xs md:text-sm font-bold text-neutral-200 uppercase">{user.isHosteler ? 'Hostel Resident' : 'Day Scholar'}</span>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-6">
               <div className="pearl-glass p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-red-900/10 flex flex-col justify-center items-center text-center">
                  <ShoppingBag size={32} className="text-red-900 mb-3 md:mb-4 md:w-10 md:h-10" />
                  <p className="text-3xl md:text-4xl font-black text-white italic">{user.soldItemIds.length}</p>
                  <p className="text-[9px] md:text-[10px] font-black text-neutral-600 uppercase tracking-widest mt-2 italic">Total Gifts Distributed</p>
               </div>
               <div className="pearl-glass p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-red-900/10 flex flex-col justify-center items-center text-center">
                  <Activity size={32} className="text-red-900 mb-3 md:mb-4 md:w-10 md:h-10" />
                  <p className="text-3xl md:text-4xl font-black text-white italic">{user.purchasedItemIds.length}</p>
                  <p className="text-[9px] md:text-[10px] font-black text-neutral-600 uppercase tracking-widest mt-2 italic">Network Syncs Claimed</p>
               </div>
            </div>
          </div>

          <div className="space-y-6 md:space-y-8 pb-8 md:pb-12">
             <h3 className="text-xl md:text-2xl font-black text-white uppercase italic underline decoration-red-900 decoration-8 underline-offset-8">Recent Network Activity</h3>
             {soldItems.length === 0 && purchasedItems.length === 0 ? (
               <div className="p-8 md:p-12 text-center bg-neutral-950 border border-neutral-900 rounded-3xl text-neutral-700 italic font-bold text-sm">
                  No public activity records found in the current node cycle.
               </div>
             ) : (
               <div className="space-y-3 md:space-y-4">
                  {soldItems.map(item => (
                    <div key={item.id} className="bg-neutral-900/40 p-4 md:p-6 rounded-2xl border border-red-900/10 flex items-center justify-between">
                       <div className="flex items-center space-x-4 md:space-x-6">
                          <div className="w-10 h-10 md:w-12 md:h-12 bg-red-900/20 rounded-xl flex items-center justify-center text-red-500 border border-red-900/30 shrink-0">
                             <ShoppingBag size={20} className="md:w-6 md:h-6" />
                          </div>
                          <div>
                             <p className="text-xs md:text-sm font-black text-neutral-200 uppercase italic line-clamp-1">{item.title}</p>
                             <p className="text-[8px] md:text-[9px] font-black text-neutral-600 uppercase tracking-widest">GIFTED TO THE HUB</p>
                          </div>
                       </div>
                       <span className="text-[9px] md:text-[10px] font-black text-red-900 uppercase italic shrink-0 ml-2">{item.createdAt}</span>
                    </div>
                  ))}
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicProfile;
