
import React, { useState, useEffect } from 'react';
import { SkillListing, Notification } from '../types';
import { MOCK_SKILLS } from '../constants';
import { BookOpen, GraduationCap, Search, User, MessageCircle, Plus, Target, X, CheckCircle2 } from 'lucide-react';

interface SkillExchangeProps {
  searchQuery: string;
  onNotify: (notif: Omit<Notification, 'id' | 'read' | 'time'>) => void;
  onOpenProfile: (userId: string) => void;
}

const SkillExchange: React.FC<SkillExchangeProps> = ({ searchQuery, onNotify, onOpenProfile }) => {
  const [listings, setListings] = useState<SkillListing[]>(() => {
    const saved = localStorage.getItem('collaba_skill_listings');
    return saved ? JSON.parse(saved) : MOCK_SKILLS;
  });
  const [activeTab, setActiveTab] = useState<'teaching' | 'learning'>('teaching');
  const [isPosting, setIsPosting] = useState(false);
  const [showSuccess, setShowSuccess] = useState<string | null>(null);

  const [formSkill, setFormSkill] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formTags, setFormTags] = useState('');

  useEffect(() => {
    localStorage.setItem('collaba_skill_listings', JSON.stringify(listings));
  }, [listings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newListing: SkillListing = {
      id: `s-${Date.now()}`,
      userId: 'currentUser',
      skill: formSkill,
      type: activeTab,
      description: formDesc,
      tags: formTags.split(',').map(t => t.trim()).filter(t => t)
    };

    setListings([newListing, ...listings]);
    setIsPosting(false);
    setFormSkill('');
    setFormDesc('');
    setFormTags('');
    setShowSuccess(`FORGE ACTIVE! Knowledge node established.`);
    onNotify({ title: 'Skill Forge Live!', message: `Listed for ${newListing.skill}.`, type: 'success' });
    setTimeout(() => setShowSuccess(null), 4000);
  };

  const filteredSkills = listings.filter(s => {
    const matchesTab = s.type === activeTab;
    const matchesSearch = !searchQuery || 
                          s.skill.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-16 animate-in fade-in duration-500 pb-20">
      {showSuccess && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[110] animate-in slide-in-from-bottom-12">
          <div className="bg-red-950 text-red-500 px-12 py-6 rounded-2xl shadow-2xl border border-red-900/50 flex items-center space-x-6 font-black uppercase italic">
            <CheckCircle2 size={32} />
            <p className="text-2xl leading-none">{showSuccess}</p>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
        <div>
          <h1 className="text-[10rem] font-black text-white tracking-tighter leading-[0.7] mb-8 uppercase">FORGE <span className="text-red-900 drop-shadow-[8px_8px_0px_black]">SYNC</span></h1>
          <p className="text-neutral-500 font-bold text-3xl max-w-2xl leading-tight uppercase tracking-tighter italic opacity-80">Decentralized peer-to-peer knowledge network.</p>
        </div>
        
        <div className="flex bg-[#0d0d0d] p-3 rounded-[2.5rem] border border-red-900/20 shadow-2xl">
          <button onClick={() => setActiveTab('teaching')} className={`px-12 py-5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'teaching' ? 'bg-red-900 text-white border border-red-700 shadow-lg' : 'text-neutral-600 hover:text-neutral-400'}`}>Mentors</button>
          <button onClick={() => setActiveTab('learning')} className={`px-12 py-5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'learning' ? 'bg-red-900 text-white border border-red-700 shadow-lg' : 'text-neutral-600 hover:text-neutral-400'}`}>Aspirants</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
        {filteredSkills.length > 0 ? (
          filteredSkills.map(listing => (
            <div key={listing.id} className="group bg-[#121212] p-12 rounded-[3.5rem] border border-red-900/10 shadow-2xl hover:border-red-900/30 transition-all hover:-translate-y-4 flex flex-col">
              <div className="flex items-center space-x-8 mb-10">
                <div className={`p-6 rounded-2xl border border-red-900/20 shadow-lg transition-all ${activeTab === 'teaching' ? 'bg-red-900/20 text-red-500 group-hover:bg-red-900 group-hover:text-white' : 'bg-neutral-900 text-neutral-500 group-hover:bg-red-900 group-hover:text-white'}`}>
                  {activeTab === 'teaching' ? <GraduationCap size={44} /> : <Target size={44} />}
                </div>
                <div className="flex-1">
                  <h3 className="font-black text-neutral-200 text-3xl tracking-tighter leading-none mb-3 uppercase italic">{listing.skill}</h3>
                  <div className="flex items-center space-x-3 text-neutral-600 font-black text-[10px] uppercase italic tracking-widest cursor-pointer hover:text-red-500 transition-colors" onClick={() => onOpenProfile(listing.userId)}>
                    <User size={16} />
                    <span>NODE_{listing.userId.substring(0, 8)}</span>
                  </div>
                </div>
              </div>
              <p className="text-neutral-500 text-2xl mb-12 font-bold leading-tight flex-1 uppercase tracking-tighter italic opacity-80">{listing.description}</p>
              <div className="flex flex-wrap gap-4 mb-12">
                {listing.tags.map(tag => (
                  <span key={tag} className="px-6 py-3 bg-[#1a1a1a] text-red-800 rounded-xl text-[10px] font-black uppercase tracking-widest italic border border-red-950">#{tag}</span>
                ))}
              </div>
              <button className={`w-full flex items-center justify-center space-x-4 py-6 rounded-2xl font-black text-sm uppercase tracking-[0.2em] transition-all shadow-xl italic active:translate-y-1 ${activeTab === 'teaching' ? 'bg-red-900 text-white hover:bg-red-800' : 'bg-neutral-900 text-neutral-500 hover:text-white'}`}>
                <MessageCircle size={24} />
                <span>{activeTab === 'teaching' ? 'INITIATE SYNC' : 'OFFER FORGE'}</span>
              </button>
            </div>
          ))
        ) : (
          <div className="col-span-full py-48 bg-neutral-900/30 rounded-[4rem] border-[6px] border-dashed border-red-950 text-center">
            <Search size={100} className="mx-auto text-neutral-800 mb-10" />
            <h3 className="text-5xl font-black text-neutral-800 tracking-tighter uppercase italic">SIGNAL VOID</h3>
          </div>
        )}
        <button onClick={() => setIsPosting(true)} className="bg-[#0d0d0d] border-[6px] border-dashed border-red-900/10 rounded-[4rem] p-16 flex flex-col items-center justify-center space-y-8 hover:bg-[#121212] group transition-all text-center min-h-[500px]">
          <div className="p-12 bg-red-900/10 rounded-full text-red-900 group-hover:scale-110 group-hover:bg-red-900 transition-all shadow-xl border border-red-900/20"><Plus size={64} /></div>
          <p className="font-black text-neutral-700 text-5xl tracking-tighter uppercase italic">START FORGE</p>
        </button>
      </div>

      {isPosting && (
        <div className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-3xl flex items-center justify-center p-6">
          <div className="bg-[#121212] w-full max-w-3xl rounded-[3rem] border border-red-900/30 shadow-2xl overflow-hidden animate-in zoom-in-95">
            <div className="p-14 bg-red-900/10 border-b border-red-900/20 flex justify-between items-center text-white">
              <div className="flex items-center gap-8">
                {activeTab === 'teaching' ? <GraduationCap size={64} className="text-red-900" /> : <Target size={64} className="text-red-900" />}
                <h2 className="text-5xl font-black tracking-tight uppercase italic leading-none">Open Node</h2>
              </div>
              <button onClick={() => setIsPosting(false)} className="p-5 bg-neutral-900 text-neutral-500 rounded-full border border-neutral-800 hover:text-white transition-all"><X size={32} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-14 space-y-10 bg-[#121212]">
              <div className="space-y-3">
                <label className="text-[11px] font-black text-neutral-600 uppercase tracking-widest italic ml-2">Topic Identity</label>
                <input value={formSkill} onChange={(e) => setFormSkill(e.target.value)} className="w-full rounded-xl border border-red-900/20 bg-[#1a1a1a] px-8 py-6 outline-none font-black text-white text-2xl uppercase tracking-tighter" placeholder="E.G. DATA SCIENCE LINK" required />
              </div>
              <div className="relative space-y-3">
                <textarea value={formDesc} onChange={(e) => setFormDesc(e.target.value)} className="w-full rounded-[2.5rem] border border-red-900/20 bg-[#1a1a1a] px-8 py-8 h-56 font-black text-neutral-300 placeholder:text-neutral-700 text-2xl uppercase tracking-tighter" placeholder="SPECIFY YOUR FORGE OUTPUT OR DEMAND..." required />
              </div>
              <div className="flex gap-8 pt-8">
                <button type="submit" className="flex-1 py-7 bg-red-900 text-white rounded-[2rem] font-black text-3xl shadow-xl transition-all uppercase italic">SYNC NODE</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillExchange;
