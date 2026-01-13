
import React, { useState, useRef } from 'react';
import { User, Notification, MarketplaceItem } from '../types';
import { 
  ShieldCheck, 
  Award, 
  Settings, 
  User as UserIcon, 
  GraduationCap, 
  Fingerprint,
  Activity,
  TrendingUp,
  History,
  Save,
  ShoppingBag,
  Camera,
  BookOpen,
  Trash2
} from 'lucide-react';

interface ProfileProps {
  user: User;
  allMarketItems: MarketplaceItem[];
  onUpdateUser: (updatedUser: User) => void;
  onDeleteItem: (id: string) => void;
  onNotify: (notif: Omit<Notification, 'id' | 'read' | 'time'>) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, allMarketItems, onUpdateUser, onDeleteItem, onNotify }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ ...user });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter items posted by user
  const userItems = allMarketItems.filter(item => user.soldItemIds.includes(item.id));

  const handleSave = () => {
    onUpdateUser(editForm);
    setIsEditing(false);
    onNotify({ title: 'Identity Synced', message: 'Your campus credentials have been updated.', type: 'success' });
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const updatedUser = { ...user, avatar: base64String };
        onUpdateUser(updatedUser);
        setEditForm(updatedUser);
        onNotify({ title: 'Biometric Update', message: 'Profile signature updated successfully.', type: 'success' });
      };
      reader.readAsDataURL(file);
    }
  };

  const StatBox = ({ label, value, icon: Icon }: any) => (
    <div className="pearl-glass p-6 md:p-8 rounded-[2rem] border border-red-900/10 hover:border-red-900/30 transition-all flex items-center space-x-6 group">
      <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-red-500 bg-red-950/20 border border-red-900/20 shadow-lg group-hover:bg-red-900 group-hover:text-white transition-all shrink-0`}>
        <Icon size={24} className="md:w-7 md:h-7" />
      </div>
      <div>
        <p className="text-[9px] md:text-[10px] text-neutral-600 font-black uppercase tracking-widest mb-1 italic">{label}</p>
        <p className="text-2xl md:text-3xl font-black text-white tracking-tighter leading-none italic">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 md:space-y-12 animate-in fade-in duration-1000 pb-20">
      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handleFileChange} 
      />

      {/* Identity Header */}
      <div className="flex flex-col xl:flex-row items-center md:items-start xl:items-end justify-between gap-8 md:gap-10">
        <div className="flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-10 text-center md:text-left w-full md:w-auto">
          <div className="relative group cursor-pointer shrink-0" onClick={handleAvatarClick}>
             <div className="w-32 h-32 md:w-40 md:h-40 rounded-[2rem] md:rounded-[2.5rem] border-4 border-red-900/20 shadow-2xl overflow-hidden bg-neutral-900 flex items-center justify-center relative">
                {user.avatar ? (
                  <img src={user.avatar} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Identity Avatar" />
                ) : (
                  <UserIcon size={48} className="text-neutral-800 md:w-16 md:h-16" />
                )}
                
                {/* Upload Overlay */}
                <div className="absolute inset-0 bg-red-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white space-y-2 backdrop-blur-sm">
                   <Camera size={24} />
                   <span className="text-[10px] font-black uppercase tracking-widest">Sync Image</span>
                </div>
             </div>
             <div className="absolute -bottom-3 -right-3 md:-bottom-4 md:-right-4 bg-red-900 p-2 md:p-3 rounded-2xl border-2 border-black shadow-xl z-10">
                <ShieldCheck className="text-white w-5 h-5 md:w-6 md:h-6" />
             </div>
          </div>
          <div>
            <div className="flex items-center justify-center md:justify-start space-x-3 mb-2 md:mb-4">
               <div className="w-2 h-2 md:w-3 md:h-3 bg-red-900 rounded-full shadow-[0_0_10px_#991b1b]"></div>
               <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.3em] text-neutral-500 italic">Identity Core Active</span>
            </div>
            {/* Responsive Text Size */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-none mb-2 md:mb-4 uppercase italic break-words">{user.name}</h1>
            <p className="text-red-500 font-black text-sm md:text-xl uppercase tracking-tighter italic opacity-80">{user.role} <span className="text-neutral-700 mx-2">/</span> {user.university}</p>
          </div>
        </div>

        <button 
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className={`w-full md:w-auto px-8 py-4 md:px-10 md:py-5 rounded-2xl flex items-center justify-center space-x-4 shadow-2xl transition-all font-black text-xs md:text-sm italic uppercase tracking-widest ${isEditing ? 'bg-green-900 text-white' : 'obsidian-btn'}`}
        >
          {isEditing ? <Save size={18} /> : <Settings size={18} />}
          <span>{isEditing ? 'Sync Changes' : 'Manage Identity'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <StatBox label="Contribution Karma" value={user.points} icon={Award} />
        <StatBox label="Network Trust" value={`${user.trustScore}/5.0`} icon={ShieldCheck} />
        <StatBox label="Sync Count" value={user.soldItemIds.length} icon={Activity} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        {/* Left Col: Credentials */}
        <div className="lg:col-span-2 space-y-8 md:space-y-12">
           <div className="pearl-glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] border border-red-900/10">
              <div className="flex items-center justify-between mb-8 md:mb-12">
                 <h3 className="text-2xl md:text-3xl font-black text-white uppercase italic underline decoration-red-900 decoration-8 underline-offset-8">Campus Credentials</h3>
                 <Fingerprint className="text-neutral-800" size={28} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                 <div className="space-y-6 md:space-y-8">
                    <div className="space-y-2 md:space-y-3">
                       <label className="text-[9px] md:text-[10px] font-black text-neutral-600 uppercase tracking-widest italic ml-2">Academic Branch</label>
                       {isEditing ? (
                         <input 
                           value={editForm.branch} 
                           onChange={(e) => setEditForm({...editForm, branch: e.target.value})}
                           className="w-full bg-neutral-900 border border-red-900/20 rounded-xl px-5 py-3 md:px-6 md:py-4 text-sm md:text-base text-white focus:border-red-500/50 outline-none transition-all font-bold uppercase"
                         />
                       ) : (
                         <p className="bg-neutral-950/50 p-5 md:p-6 rounded-2xl border border-neutral-900 text-neutral-300 font-bold uppercase tracking-tight text-sm md:text-base">{user.branch || 'Not Specified'}</p>
                       )}
                    </div>
                    <div className="space-y-2 md:space-y-3">
                       <label className="text-[9px] md:text-[10px] font-black text-neutral-600 uppercase tracking-widest italic ml-2">Enrollment Year</label>
                       {isEditing ? (
                         <input 
                           type="number"
                           value={editForm.year} 
                           onChange={(e) => setEditForm({...editForm, year: parseInt(e.target.value) || 0})}
                           className="w-full bg-neutral-900 border border-red-900/20 rounded-xl px-5 py-3 md:px-6 md:py-4 text-sm md:text-base text-white focus:border-red-500/50 outline-none transition-all font-bold"
                         />
                       ) : (
                         <p className="bg-neutral-950/50 p-5 md:p-6 rounded-2xl border border-neutral-900 text-neutral-300 font-bold uppercase tracking-tight text-sm md:text-base">Year {user.year}</p>
                       )}
                    </div>
                 </div>

                 <div className="space-y-6 md:space-y-8">
                    <div className="space-y-2 md:space-y-3">
                       <label className="text-[9px] md:text-[10px] font-black text-neutral-600 uppercase tracking-widest italic ml-2">Verified EDU Email</label>
                       <p className="bg-neutral-900/30 p-5 md:p-6 rounded-2xl border border-neutral-800 text-neutral-500 font-bold select-none cursor-not-allowed italic text-xs md:text-sm truncate">{user.email}</p>
                    </div>
                    <div className="space-y-2 md:space-y-3">
                       <label className="text-[9px] md:text-[10px] font-black text-neutral-600 uppercase tracking-widest italic ml-2">Residency Status</label>
                       {isEditing ? (
                         <select 
                           value={editForm.isHosteler ? 'true' : 'false'}
                           onChange={(e) => setEditForm({...editForm, isHosteler: e.target.value === 'true'})}
                           className="w-full bg-neutral-900 border border-red-900/20 rounded-xl px-5 py-3 md:px-6 md:py-4 text-sm md:text-base text-white focus:border-red-500/50 outline-none transition-all font-bold uppercase"
                         >
                            <option value="true">On-Campus Hosteler</option>
                            <option value="false">Day Scholar / Off-Campus</option>
                         </select>
                       ) : (
                         <p className="bg-neutral-950/50 p-5 md:p-6 rounded-2xl border border-neutral-900 text-neutral-300 font-bold uppercase tracking-tight text-sm md:text-base">{user.isHosteler ? 'On-Campus Resident' : 'Day Scholar'}</p>
                       )}
                    </div>
                 </div>
              </div>
           </div>

           {/* Signal History (REAL DATA) */}
           <div className="pearl-glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] border border-red-900/10">
              <div className="flex items-center justify-between mb-8 md:mb-12">
                 <h3 className="text-2xl md:text-3xl font-black text-white uppercase italic underline decoration-red-900 decoration-8 underline-offset-8">Signal Output History</h3>
                 <History className="text-neutral-800" size={28} />
              </div>
              
              <div className="space-y-4 md:space-y-6">
                 {userItems.length === 0 ? (
                   <div className="text-center p-8 text-neutral-600 italic">No signals broadcasted yet.</div>
                 ) : (
                   userItems.map(item => (
                     <div key={item.id} className="flex items-center justify-between p-4 md:p-6 bg-neutral-900/30 rounded-2xl border border-neutral-900 hover:border-red-900/20 transition-all group">
                        <div className="flex items-center space-x-4 md:space-x-6 overflow-hidden">
                           <div className="p-3 md:p-4 bg-red-900/10 text-red-900 rounded-xl border border-red-900/20 shrink-0">
                              <ShoppingBag size={20} className="md:w-6 md:h-6" />
                           </div>
                           <div className="min-w-0">
                              <p className="text-sm md:text-lg font-black text-neutral-200 uppercase italic tracking-tighter leading-none mb-1 truncate">{item.title}</p>
                              <p className="text-[8px] md:text-[10px] text-neutral-700 font-black uppercase tracking-widest">{item.isClaimed ? 'CLAIMED' : 'ACTIVE'}</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-4 pl-4 shrink-0">
                           <div className="text-right">
                              <p className="text-base md:text-xl font-black text-red-500 leading-none">+{item.pointsValue} KARMA</p>
                              <p className="text-[8px] md:text-[9px] text-neutral-800 font-black uppercase mt-1">{item.createdAt}</p>
                           </div>
                           <button onClick={() => onDeleteItem(item.id)} className="p-3 bg-neutral-950 text-red-900 rounded-xl hover:bg-red-900 hover:text-white transition-all shadow-lg opacity-0 group-hover:opacity-100">
                              <Trash2 size={16} />
                           </button>
                        </div>
                     </div>
                   ))
                 )}
              </div>
           </div>
        </div>

        {/* Right Col: Analytics */}
        <div className="space-y-8 md:space-y-12">
           <div className="pearl-glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-red-900/10">
              <h3 className="text-lg md:text-xl font-black text-white tracking-tight uppercase italic underline decoration-red-900 decoration-8 underline-offset-8 mb-8 md:mb-12">Identity Metrics</h3>
              <div className="space-y-8 md:space-y-10">
                 <div>
                    <div className="flex justify-between items-end mb-4">
                       <p className="text-[9px] md:text-[10px] text-neutral-600 font-black uppercase tracking-widest italic">Node Reputation</p>
                       <p className="text-xs md:text-sm font-black text-red-500">EXCELLENT</p>
                    </div>
                    <div className="w-full bg-neutral-900 h-2 md:h-3 rounded-full overflow-hidden p-0.5 border border-white/5">
                       <div className="bg-red-900 h-full rounded-full transition-all duration-1000" style={{ width: '92%' }}></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between items-end mb-4">
                       <p className="text-[9px] md:text-[10px] text-neutral-600 font-black uppercase tracking-widest italic">Verification Level</p>
                       <p className="text-xs md:text-sm font-black text-white">L-1 CITIZEN</p>
                    </div>
                    <div className="w-full bg-neutral-900 h-2 md:h-3 rounded-full overflow-hidden p-0.5 border border-white/5">
                       <div className="bg-white/10 h-full rounded-full" style={{ width: '100%' }}></div>
                    </div>
                 </div>
              </div>
              <div className="mt-12 pt-8 md:mt-16 md:pt-12 border-t border-neutral-900">
                 <div className="flex items-center space-x-4 mb-6 md:mb-8">
                    <TrendingUp className="text-red-900" />
                    <p className="text-xs md:text-sm font-black text-white uppercase italic">Growth Potential</p>
                 </div>
                 <p className="text-neutral-500 text-[10px] md:text-xs font-bold leading-relaxed uppercase italic">Your current Karma output is 40% higher than your department average. Maintain sync frequency to level up.</p>
              </div>
           </div>

           <div className="bg-red-950/10 border border-red-900/20 p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] text-white shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 md:p-8 opacity-5 group-hover:rotate-45 transition-transform duration-1000"><GraduationCap size={100} className="text-red-900 md:w-36 md:h-36" /></div>
              <h3 className="text-xl md:text-2xl font-black mb-4 md:mb-6 tracking-tight text-red-500 uppercase italic">Security Profile</h3>
              <p className="text-neutral-400 font-bold text-xs md:text-sm leading-snug mb-8 md:mb-10 uppercase tracking-tighter italic">Identity verified via University Domain. Multi-factor link established.</p>
              <button className="w-full py-3 md:py-4 bg-red-900/20 text-red-500 border border-red-900/40 rounded-xl font-black text-[9px] md:text-[10px] uppercase tracking-widest hover:bg-red-900 hover:text-white transition-all">Reset Sync Keys</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
