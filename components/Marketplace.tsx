
import React, { useState } from 'react';
import { MarketplaceItem, User as UserType, Notification } from '../types';
import { Plus, Gift, Award, X, Filter, CheckCircle2, User as UserIcon, MessageCircle, Share2, Trash2, Send, Globe, Search } from 'lucide-react';

const InputField = ({ label, type = "text", value, onChange, placeholder, required = true }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest ml-1">{label}</label>
    <input 
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full bg-[#1a1a1a] border border-red-900/20 rounded-xl px-5 py-3.5 text-white focus:border-red-500/50 outline-none transition-all font-medium"
    />
  </div>
);

interface MarketplaceProps {
  items: MarketplaceItem[];
  onPost: (item: MarketplaceItem) => void;
  onDelete: (id: string) => void;
  onComment: (id: string, text: string) => void;
  onClaim: (id: string, sellerId: string) => void;
  currentUser: UserType;
  searchQuery: string;
  onNotify: (notif: Omit<Notification, 'id' | 'read' | 'time'>) => void;
  onOpenProfile: (userId: string) => void;
}

const Marketplace: React.FC<MarketplaceProps> = ({ 
  items, 
  onPost, 
  onDelete, 
  onComment,
  onClaim, 
  currentUser, 
  searchQuery, 
  onNotify, 
  onOpenProfile 
}) => {
  const [isPosting, setIsPosting] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showSuccess, setShowSuccess] = useState<string | null>(null);
  
  // Comment section state
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formPoints, setFormPoints] = useState(50);
  const [formCategory, setFormCategory] = useState<'Textbooks' | 'Electronics' | 'Furniture' | 'Clothing' | 'Essentials' | 'Other'>('Other');

  const categories = ['All', 'Textbooks', 'Electronics', 'Furniture', 'Clothing', 'Essentials', 'Other'];

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: MarketplaceItem = {
      id: `m-${Date.now()}`,
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      title: formTitle,
      description: formDesc,
      pointsValue: formPoints,
      category: formCategory,
      imageUrl: `https://picsum.photos/seed/${formTitle}/400/300`,
      createdAt: new Date().toISOString().split('T')[0],
      comments: []
    };
    
    onPost(newItem);
    setIsPosting(false);
    setShowSuccess(`SYNCED! +${formPoints} KARMA`);
    onNotify({ title: 'Demand Node Met!', message: `${formTitle} is live on pulse.`, type: 'success' });
    setTimeout(() => setShowSuccess(null), 4000);

    // Reset Form
    setFormTitle('');
    setFormDesc('');
    setFormPoints(50);
  };

  const handleClaimSubmit = (itemId: string, sellerId: string, itemTitle: string, sellerName: string) => {
    onClaim(itemId, sellerId);
    setShowSuccess(`LINK ESTABLISHED WITH ${sellerName}`);
    onNotify({ title: 'Demand Node Met!', message: `Claimed: ${itemTitle}`, type: 'info' });
    setTimeout(() => setShowSuccess(null), 4000);
  };

  const handleAnalyze = (itemTitle: string) => {
    // Opens a deep search in a new tab to analyze the item
    const query = encodeURIComponent(itemTitle);
    window.open(`https://www.google.com/search?q=${query}`, '_blank');
    onNotify({ title: 'Deep Search Initiated', message: 'Analyzing item context via external web node.', type: 'info' });
  };

  const handleShare = (item: MarketplaceItem) => {
    const text = `Check out "${item.title}" by ${item.sellerName} on Collaba!`;
    navigator.clipboard.writeText(text);
    onNotify({ title: 'Link Copied', message: 'Signal link copied to clipboard.', type: 'info' });
  };

  const submitComment = (itemId: string) => {
    if (!commentText.trim()) return;
    onComment(itemId, commentText);
    setCommentText('');
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = !searchQuery || 
                          item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-12 pb-20 relative animate-in fade-in duration-700">
      {showSuccess && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[110] animate-in slide-in-from-bottom-10">
          <div className="bg-red-950 text-red-500 px-10 py-5 rounded-2xl shadow-2xl border border-red-900/50 flex items-center space-x-6 font-black uppercase italic tracking-tighter">
            <Award size={32} />
            <p className="text-xl leading-none">{showSuccess}</p>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div className="space-y-3">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-4 h-4 bg-red-900 rounded-full border border-red-500/50 shadow-[0_0_10px_#991b1b]"></div>
            <span className="text-[14px] font-black tracking-[0.3em] text-neutral-500 uppercase italic">Peer Signal Hub</span>
          </div>
          <h1 className="text-[8rem] font-black text-white tracking-tighter leading-[0.75] mb-6 uppercase">
            FREE <span className="text-red-900 drop-shadow-[6px_6px_0px_black]">SYNC</span>
          </h1>
          <p className="text-neutral-500 font-bold text-3xl max-w-2xl leading-tight uppercase tracking-tighter italic">Verified circular economy. Zero cost node.</p>
        </div>
        
        <button onClick={() => setIsPosting(true)} className="obsidian-btn px-12 py-7 rounded-2xl flex items-center justify-center space-x-6 shadow-2xl transition-all font-black text-2xl italic">
          <Plus size={32} />
          <span>GIFT SIGNAL</span>
        </button>
      </div>

      <div className="bg-[#121212] p-5 rounded-3xl border border-red-900/20 shadow-xl flex flex-col md:flex-row gap-6 items-center">
        <div className="flex items-center space-x-4 px-8 border-r border-red-900/20 hidden md:flex shrink-0">
          <Filter className="text-red-900" size={32} />
          <span className="text-sm font-black text-neutral-600 uppercase tracking-widest italic">Node Sectors</span>
        </div>
        <div className="flex flex-wrap gap-4 flex-1">
          {categories.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-8 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${selectedCategory === cat ? 'bg-red-900 border-red-700 text-white shadow-lg' : 'bg-neutral-900 border-neutral-800 text-neutral-500 hover:text-neutral-300'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {filteredItems.map((item) => (
          <div key={item.id} className={`bg-[#121212] border border-red-900/10 rounded-[2.5rem] overflow-hidden flex flex-col group transition-all duration-500 shadow-2xl ${item.isClaimed ? 'opacity-60' : 'hover:-translate-y-4 hover:border-red-900/40'}`}>
            <div className="relative h-80 overflow-hidden bg-black border-b border-red-900/20">
              <img src={item.imageUrl} className={`w-full h-full object-cover transition-transform duration-700 opacity-80 ${item.isClaimed ? 'grayscale' : 'group-hover:scale-105'}`} alt={item.title} />
              <div className="absolute top-8 left-8 flex gap-2">
                 <div className="bg-red-950 border border-red-900/50 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-red-500 italic">
                  {item.category}
                 </div>
              </div>
              
              {/* Actions Overlay */}
              <div className="absolute top-8 right-8 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleAnalyze(item.title)} title="Analyze on Web" className="p-3 bg-neutral-900/80 text-white rounded-xl hover:bg-blue-600 hover:text-white transition-colors backdrop-blur-md">
                   <Globe size={18} />
                </button>
                <button onClick={() => handleShare(item)} title="Share" className="p-3 bg-neutral-900/80 text-white rounded-xl hover:bg-white hover:text-black transition-colors backdrop-blur-md">
                   <Share2 size={18} />
                </button>
                {currentUser.id === item.sellerId && (
                  <button onClick={() => onDelete(item.id)} title="Delete" className="p-3 bg-red-900/80 text-white rounded-xl hover:bg-red-600 transition-colors backdrop-blur-md">
                     <Trash2 size={18} />
                  </button>
                )}
              </div>

              <div className="absolute bottom-8 right-8 bg-neutral-950 text-red-500 px-8 py-4 rounded-xl font-black text-sm shadow-xl flex items-center space-x-3 border border-red-900/20 italic">
                <Award size={20} />
                <span>+{item.pointsValue} KARMA</span>
              </div>
            </div>
            
            <div className="p-12 flex flex-col flex-1">
              <div className="flex items-center space-x-4 mb-6 cursor-pointer hover:text-red-500 transition-colors" onClick={() => onOpenProfile(item.sellerId)}>
                <UserIcon size={20} className="text-red-900" />
                <span className="text-xs font-black uppercase italic tracking-widest text-neutral-400">By {item.sellerName}</span>
              </div>
              <h3 className="font-black text-white text-4xl tracking-tighter leading-none mb-6 uppercase italic">{item.title}</h3>
              <p className="text-neutral-500 text-xl font-bold leading-tight mb-12 line-clamp-3 flex-1 uppercase tracking-tighter italic opacity-80">
                {item.description}
              </p>
              
              {/* Comment Section Toggle */}
              <div className="mb-8">
                 <button onClick={() => setActiveCommentId(activeCommentId === item.id ? null : item.id)} className="text-xs font-black uppercase tracking-widest text-neutral-600 hover:text-white flex items-center gap-2 transition-colors">
                    <MessageCircle size={16} />
                    {item.comments?.length || 0} Comments
                 </button>
                 
                 {activeCommentId === item.id && (
                   <div className="mt-4 pt-4 border-t border-white/5 animate-in slide-in-from-top-2">
                      <div className="space-y-3 mb-4 max-h-40 overflow-y-auto">
                         {(item.comments || []).length === 0 && <p className="text-[10px] text-neutral-700 italic">No signals yet.</p>}
                         {item.comments?.map(c => (
                           <div key={c.id} className="text-sm">
                              <span className="font-bold text-red-500 text-xs mr-2">{c.authorName}:</span>
                              <span className="text-neutral-400">{c.text}</span>
                           </div>
                         ))}
                      </div>
                      <div className="flex gap-2">
                         <input 
                           value={commentText}
                           onChange={(e) => setCommentText(e.target.value)}
                           className="flex-1 bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-red-900/50"
                           placeholder="Add signal..."
                         />
                         <button onClick={() => submitComment(item.id)} className="p-2 bg-red-900 rounded-lg text-white hover:bg-red-800"><Send size={14}/></button>
                      </div>
                   </div>
                 )}
              </div>

              <div className="pt-10 border-t border-red-900/10 flex items-center justify-between">
                 {item.sellerId !== currentUser.id && !item.isClaimed ? (
                    <button onClick={() => handleClaimSubmit(item.id, item.sellerId, item.title, item.sellerName)} className="bg-red-900 text-white px-10 py-5 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-4 transition-all shadow-lg active:translate-y-0.5 italic hover:bg-red-800">
                      SYNC LINK
                    </button>
                 ) : (
                    <div className="bg-[#1a1a1a] text-neutral-500 px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-4 border border-neutral-800">
                      <CheckCircle2 size={20} className="text-red-900" /> {item.isClaimed ? 'LINKED' : 'MY SIGNAL'}
                    </div>
                 )}
                 <span className="text-[10px] text-neutral-700 font-black uppercase tracking-widest italic">NOD_{item.createdAt}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isPosting && (
        <div className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-3xl flex items-center justify-center p-6">
          <div className="bg-[#121212] w-full max-w-3xl rounded-[3rem] border border-red-900/30 shadow-2xl overflow-hidden animate-in zoom-in-95">
            <div className="p-12 bg-neutral-950 border-b border-red-900/20 flex justify-between items-center">
              <h2 className="text-4xl font-black text-white tracking-tight flex items-center gap-8 uppercase italic leading-none">
                <Gift size={48} className="text-red-900" />
                INITIATE GIFT SIGNAL
              </h2>
              <button onClick={() => setIsPosting(false)} className="p-4 bg-neutral-900 text-neutral-500 rounded-full border border-neutral-800 hover:text-white transition-all">
                <X size={28} />
              </button>
            </div>
            <form onSubmit={handlePostSubmit} className="p-12 space-y-8">
              <InputField label="Signal Identifier" value={formTitle} onChange={(e: any) => setFormTitle(e.target.value)} placeholder="TITLE" />
              <div className="flex gap-8">
                <div className="flex-1 space-y-2">
                   <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest italic ml-2">Broadcast Sector</label>
                   <select className="w-full rounded-xl border border-red-900/20 px-6 py-4 font-black bg-[#1a1a1a] text-white uppercase appearance-none" value={formCategory} onChange={(e) => setFormCategory(e.target.value as any)}>
                      {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                <div className="w-40">
                   <InputField label="Karma Output" type="number" value={formPoints} onChange={(e: any) => setFormPoints(parseInt(e.target.value))} />
                </div>
              </div>
              <div className="relative space-y-2">
                <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest italic ml-2">Signal Data</label>
                <textarea value={formDesc} onChange={(e) => setFormDesc(e.target.value)} className="w-full rounded-2xl border border-red-900/20 px-8 py-6 h-40 font-black text-neutral-300 placeholder:text-neutral-700 text-xl uppercase tracking-tighter" placeholder="SPEC CONDITION & SYNC POINT..." required />
              </div>
              <button type="submit" className="w-full py-6 obsidian-btn rounded-2xl text-2xl uppercase italic tracking-widest shadow-2xl">
                BROADCAST SIGNAL
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
