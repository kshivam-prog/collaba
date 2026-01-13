
import React, { useState, useEffect, useCallback } from 'react';
import { AppView, User, Notification, MarketplaceItem, Comment } from './types';
import { MOCK_USER, MOCK_MARKET_ITEMS } from './constants';
import Layout from './components/Layout';
import Marketplace from './components/Marketplace';
import SkillExchange from './components/SkillExchange';
import CollaborationHub from './components/CollaborationHub';
import Profile from './components/Profile';
import PublicProfile from './components/PublicProfile';
import { 
  ShieldCheck, 
  ChevronRight, 
  TrendingUp, 
  Zap, 
  Gift, 
  Plus, 
  Layers, 
  Activity, 
  Clock, 
  Award, 
  User as UserIcon, 
  ArrowRight,
  Sparkles,
  Globe,
  Lock,
  X
} from 'lucide-react';

const InputField = ({ label, type = "text", value, onChange, placeholder, required = true }: any) => (
  <div className="space-y-1.5 w-full">
    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">{label}</label>
    <input 
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-neutral-600 focus:border-white/20 focus:bg-white/5 outline-none transition-all text-sm font-medium backdrop-blur-sm"
    />
  </div>
);

const AuthView: React.FC<{ 
  onLogin: (user: User) => void;
  registeredUsers: User[];
  onSignup: (user: User) => void;
}> = ({ onLogin, registeredUsers, onSignup }) => {
  const [mode, setMode] = useState<'selection' | 'student-login' | 'student-signup'>('selection');
  const [error, setError] = useState<string | null>(null);
  
  const [studentForm, setStudentForm] = useState({
    name: '', email: '', university: '', enrollment: '', branch: '', year: 1, isHosteler: false,
  });

  const [studentLoginData, setStudentLoginData] = useState({ name: '', email: '', enrollment: '' });

  const handleStudentSignup = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = { 
      ...studentForm, 
      id: `u-${Date.now()}`, 
      isVerified: true, 
      avatar: '', 
      trustScore: 5.0, 
      points: 100, 
      role: 'student',
      soldItemIds: [],
      purchasedItemIds: []
    };
    onSignup(newUser);
    onLogin(newUser);
  };

  const handleStudentLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const loginName = studentLoginData.name.trim().toLowerCase();
    const loginEmail = studentLoginData.email.trim().toLowerCase();
    const loginEnroll = studentLoginData.enrollment.trim().toLowerCase();

    const found = registeredUsers.find(u => {
      const dbName = u.name.trim().toLowerCase();
      const dbEmail = u.email.trim().toLowerCase();
      const dbEnroll = (u.enrollment || "").trim().toLowerCase();
      return dbName === loginName && dbEmail === loginEmail && dbEnroll === loginEnroll;
    });

    if (found) {
      onLogin(found);
    } else {
      setError("Credentials not recognized. Please check your spelling.");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 relative overflow-hidden bg-black">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-900/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="w-full max-w-5xl z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        
        {/* Left Side: Hero Text */}
        <div className="hidden lg:block space-y-8">
           <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-blue-400">
             <ShieldCheck size={14} />
             <span>University Verified Network</span>
           </div>
           <h1 className="text-7xl font-bold tracking-tight text-white leading-[1.1]">
             Campus <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Sync Node.</span>
           </h1>
           <p className="text-xl text-neutral-400 max-w-md leading-relaxed">
             The secure backbone for student exchange, collaboration, and skill trading. Verified via edu-domain.
           </p>
           
           <div className="flex items-center space-x-8 pt-8 opacity-60">
             <div className="flex flex-col">
               <span className="text-2xl font-bold text-white">100%</span>
               <span className="text-xs uppercase tracking-wider text-neutral-500">Verified</span>
             </div>
             <div className="w-px h-10 bg-white/10"></div>
             <div className="flex flex-col">
               <span className="text-2xl font-bold text-white">0%</span>
               <span className="text-xs uppercase tracking-wider text-neutral-500">Fees</span>
             </div>
             <div className="w-px h-10 bg-white/10"></div>
             <div className="flex flex-col">
               <span className="text-2xl font-bold text-white">Web3</span>
               <span className="text-xs uppercase tracking-wider text-neutral-500">Ready</span>
             </div>
           </div>
        </div>

        {/* Right Side: Auth Card */}
        <div className="w-full max-w-md mx-auto">
          <div className="glass-panel p-8 md:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
            {/* Ambient inner glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] -z-10"></div>

            <div className="flex items-center justify-between mb-8">
               <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                     <Sparkles className="text-black" size={20} fill="black" />
                  </div>
                  <span className="text-xl font-bold">Collaba</span>
               </div>
               {mode !== 'selection' && (
                 <button onClick={() => { setError(null); setMode('selection'); }} className="text-xs font-medium text-neutral-500 hover:text-white transition-colors">
                   Back
                 </button>
               )}
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start space-x-3">
                 <Lock className="text-red-500 shrink-0 mt-0.5" size={16} />
                 <p className="text-xs text-red-200 leading-relaxed font-medium">{error}</p>
              </div>
            )}

            {mode === 'selection' && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-2xl font-bold text-white">Welcome, Citizen.</h2>
                <p className="text-neutral-400 text-sm mb-8">Select your entry protocol.</p>
                
                <button onClick={() => setMode('student-login')} className="group w-full p-4 bg-white text-black rounded-2xl font-bold flex items-center justify-between hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-white/10">
                   <span>Access Existing Node</span>
                   <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button onClick={() => setMode('student-signup')} className="group w-full p-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-2xl font-bold text-white flex items-center justify-between hover:scale-[1.02] active:scale-[0.98] transition-all">
                   <span>Initialize New Identity</span>
                   <Globe size={20} className="text-neutral-500 group-hover:text-white transition-colors" />
                </button>
              </div>
            )}

            {(mode === 'student-signup' || mode === 'student-login') && (
              <div className="animate-in slide-in-from-right-8 duration-300">
                 <h2 className="text-2xl font-bold text-white mb-6">
                   {mode === 'student-signup' ? 'Identity Initialization' : 'Secure Login'}
                 </h2>
                 <form onSubmit={mode === 'student-signup' ? handleStudentSignup : handleStudentLoginSubmit} className="space-y-4">
                    {mode === 'student-signup' && (
                      <>
                        <InputField label="Full Name" value={studentForm.name} onChange={(e: any) => setStudentForm({...studentForm, name: e.target.value})} placeholder="Alex Rivera" />
                        <InputField label="Edu Email" value={studentForm.email} onChange={(e: any) => setStudentForm({...studentForm, email: e.target.value})} placeholder="alex@stanford.edu" />
                        <InputField label="Enrollment Key" value={studentForm.enrollment} onChange={(e: any) => setStudentForm({...studentForm, enrollment: e.target.value})} placeholder="ID-2024-X" />
                      </>
                    )}
                    {mode === 'student-login' && (
                      <>
                        <InputField label="Identity Name" value={studentLoginData.name} onChange={(e: any) => setStudentLoginData({...studentLoginData, name: e.target.value})} placeholder="Full Name" />
                        <InputField label="Edu Email" value={studentLoginData.email} onChange={(e: any) => setStudentLoginData({...studentLoginData, email: e.target.value})} placeholder="University Email" />
                        <InputField label="Enrollment Key" value={studentLoginData.enrollment} onChange={(e: any) => setStudentLoginData({...studentLoginData, enrollment: e.target.value})} placeholder="Your ID" />
                      </>
                    )}
                    <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-bold shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 transition-all mt-6 hover:scale-[1.02] active:scale-[0.98]">
                      {mode === 'student-signup' ? 'Establish Link' : 'Authenticate'}
                    </button>
                 </form>
              </div>
            )}
          </div>
          <p className="text-center text-[10px] text-neutral-600 font-bold uppercase tracking-widest mt-8">Secured by University Domain Protocol</p>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<AppView>(AppView.FEED);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isGlobalShareOpen, setIsGlobalShareOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [viewingUser, setViewingUser] = useState<User | null>(null);
  const [marketItems, setMarketItems] = useState<MarketplaceItem[]>([]);

  useEffect(() => {
    const savedUsers = localStorage.getItem('collaba_users');
    setRegisteredUsers(savedUsers ? JSON.parse(savedUsers) : [MOCK_USER]);

    const savedNotifs = localStorage.getItem('collaba_notifications');
    setNotifications(savedNotifs ? JSON.parse(savedNotifs) : []);

    const savedItems = localStorage.getItem('collaba_marketplace_items');
    setMarketItems(savedItems ? JSON.parse(savedItems) : MOCK_MARKET_ITEMS);
  }, []);

  // Sync marketItems to local storage whenever they change
  useEffect(() => {
    if (marketItems.length > 0) {
       localStorage.setItem('collaba_marketplace_items', JSON.stringify(marketItems));
    }
  }, [marketItems]);

  const handleSignup = (user: User) => {
    const updated = [...registeredUsers, user];
    setRegisteredUsers(updated);
    localStorage.setItem('collaba_users', JSON.stringify(updated));
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentView(AppView.FEED);
  };

  const handlePostItem = (newItem: MarketplaceItem) => {
    if (!currentUser) return;
    
    // Update items list
    setMarketItems(prev => [newItem, ...prev]);
    
    // Update User points and soldItems
    const updatedUser = { 
      ...currentUser, 
      points: currentUser.points + newItem.pointsValue,
      soldItemIds: [...currentUser.soldItemIds, newItem.id] 
    };
    handleUpdateUser(updatedUser);
  };

  const handleDeleteItem = (itemId: string) => {
    if (!currentUser) return;
    setMarketItems(prev => prev.filter(item => item.id !== itemId));
    
    const updatedUser = {
      ...currentUser,
      soldItemIds: currentUser.soldItemIds.filter(id => id !== itemId)
    };
    handleUpdateUser(updatedUser);
    addNotification({ title: 'Signal Terminated', message: 'Item removed from the network.', type: 'info' });
  };

  const handleAddComment = (itemId: string, text: string) => {
    if (!currentUser) return;
    
    const newComment: Comment = {
      id: `c-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      text: text,
      createdAt: new Date().toLocaleDateString()
    };

    setMarketItems(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, comments: [...(item.comments || []), newComment] };
      }
      return item;
    }));
  };

  const handleClaimItem = (itemId: string, sellerId: string) => {
    if (!currentUser) return;
    
    // Update item status
    setMarketItems(prev => prev.map(item => item.id === itemId ? { ...item, isClaimed: true } : item));
    
    // Update user history
    const updatedCurrentUser = { ...currentUser, purchasedItemIds: [...currentUser.purchasedItemIds, itemId] };
    handleUpdateUser(updatedCurrentUser);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    const updatedDb = registeredUsers.map(u => u.id === updatedUser.id ? updatedUser : u);
    setRegisteredUsers(updatedDb);
    localStorage.setItem('collaba_users', JSON.stringify(updatedDb));
  };

  const updatePoints = (points: number) => {
    if (currentUser) {
      handleUpdateUser({ ...currentUser, points: currentUser.points + points });
    }
  };

  const openUserProfile = (userId: string) => {
    const user = registeredUsers.find(u => u.id === userId);
    if (user) setViewingUser(user);
    else {
      setViewingUser({
        id: userId,
        name: 'Peer Node',
        email: 'node@edu.com',
        university: 'Global Campus',
        isVerified: true,
        avatar: '',
        trustScore: 4.5,
        points: 200,
        role: 'student',
        soldItemIds: marketItems.filter(i => i.sellerId === userId).map(i => i.id),
        purchasedItemIds: []
      });
    }
  };

  const addNotification = useCallback((notif: Omit<Notification, 'id' | 'read' | 'time'>) => {
    const newNotif: Notification = {
      ...notif,
      id: `n-${Date.now()}`,
      read: false,
      time: 'Just now'
    };
    setNotifications(prev => [newNotif, ...prev]);
  }, []);

  if (!currentUser) return <AuthView onLogin={handleLogin} onSignup={handleSignup} registeredUsers={registeredUsers} />;

  return (
    <Layout user={currentUser} activeView={currentView} setView={setCurrentView} onLogout={() => setCurrentUser(null)} searchQuery={searchQuery} setSearchQuery={setSearchQuery} notifications={notifications} onMarkRead={() => setNotifications(prev => prev.map(n => ({...n, read: true})))}>
      {viewingUser && <PublicProfile user={viewingUser} onClose={() => setViewingUser(null)} allMarketItems={marketItems} />}
      
      {isGlobalShareOpen && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-6">
          <div className="glass-panel w-full max-w-xl rounded-3xl p-10 relative animate-in zoom-in-95 duration-300">
            <button onClick={() => setIsGlobalShareOpen(false)} className="absolute top-6 right-6 p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-all"><X size={20} /></button>
            <h2 className="text-3xl font-bold text-white mb-8 text-center">System Signal</h2>
            <div className="grid grid-cols-2 gap-6">
               <button onClick={() => { setCurrentView(AppView.MARKETPLACE); setIsGlobalShareOpen(false); }} className="p-8 bg-white/5 hover:bg-white/10 rounded-2xl text-center group transition-all border border-white/5 hover:border-pink-500/50">
                  <Gift size={40} className="mx-auto text-pink-500 mb-4 group-hover:scale-110 transition-transform" />
                  <p className="font-semibold text-white">Gift Signal</p>
               </button>
               <button onClick={() => { setCurrentView(AppView.COLLAB); setIsGlobalShareOpen(false); }} className="p-8 bg-white/5 hover:bg-white/10 rounded-2xl text-center group transition-all border border-white/5 hover:border-yellow-500/50">
                  <Zap size={40} className="mx-auto text-yellow-500 mb-4 group-hover:scale-110 transition-transform" />
                  <p className="font-semibold text-white">Team Node</p>
               </button>
            </div>
          </div>
        </div>
      )}

      {currentView === AppView.FEED && (
        <div className="space-y-8 animate-in fade-in duration-700">
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                 <div className="flex items-center space-x-2 mb-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></div>
                    <span className="text-xs font-semibold tracking-wide text-white/60 uppercase">Live Pulse</span>
                 </div>
                 <h1 className="text-5xl md:text-6xl font-bold tracking-tighter text-white mb-2">Campus <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Stream</span></h1>
                 <p className="text-neutral-400 text-lg">Real-time interactions within {currentUser.university}.</p>
              </div>
              <button onClick={() => setIsGlobalShareOpen(true)} className="px-8 py-4 bg-white text-black hover:bg-neutral-200 rounded-2xl font-bold transition-all flex items-center space-x-3 shadow-lg hover:shadow-xl hover:-translate-y-1">
                 <Plus size={20} />
                 <span>New Signal</span>
              </button>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                 {/* Hero Card */}
                 <div className="bg-gradient-to-br from-blue-900/50 to-purple-900/50 border border-white/10 p-10 rounded-[2.5rem] relative overflow-hidden backdrop-blur-xl shadow-2xl">
                    <div className="absolute top-0 right-0 p-10 opacity-10">
                       <ShieldCheck size={200} />
                    </div>
                    <div className="relative z-10">
                       <h3 className="text-4xl font-bold text-white mb-2">Trust Score</h3>
                       <p className="text-white/70 mb-8 text-xl">Campus Standing: <span className="text-blue-400 font-bold">{currentUser.trustScore} / 5.0</span></p>
                       <button onClick={() => setCurrentView(AppView.MARKETPLACE)} className="bg-white/10 hover:bg-white/20 border border-white/10 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all backdrop-blur-md">
                         Browse Market
                       </button>
                    </div>
                 </div>

                 <div className="space-y-4">
                    <h4 className="text-sm font-bold text-neutral-500 uppercase tracking-wider pl-2">Recent Signals</h4>
                    {marketItems.slice(0, 3).map((item, i) => (
                      <div key={item.id} className="glass-panel p-6 rounded-3xl hover:bg-white/5 transition-all flex items-center space-x-6 cursor-pointer group" onClick={() => openUserProfile(item.sellerId)}>
                         <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl bg-gradient-to-br from-pink-500/10 to-orange-500/10 text-pink-500 border border-white/5 group-hover:scale-110 transition-transform">
                            <Gift size={28}/>
                         </div>
                         <div className="flex-1">
                            <p className="text-lg font-bold text-white group-hover:text-pink-400 transition-colors">{item.title}</p>
                            <p className="text-xs text-neutral-500 mt-1 flex items-center gap-2">
                               By {item.sellerName} • {item.createdAt}
                            </p>
                         </div>
                         <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                            <ChevronRight className="text-white/40" size={20} />
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="space-y-6">
                 <div className="glass-panel p-10 rounded-[2.5rem] text-center flex flex-col items-center justify-center aspect-square relative group overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-green-500/5 group-hover:to-green-500/10 transition-colors"></div>
                    <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4 z-10">Karma Balance</h3>
                    <p className="text-8xl font-black text-white mb-2 z-10 tracking-tighter">{currentUser.points}</p>
                    <TrendingUp className="text-green-500 z-10" size={32} />
                 </div>

                 <div className="glass-panel p-8 rounded-[2.5rem] relative overflow-hidden group hover:bg-white/5 transition-all cursor-pointer" onClick={() => setCurrentView(AppView.PROFILE)}>
                    <div className="flex items-center justify-between mb-6">
                       <h3 className="text-xl font-bold text-white">Impact Stats</h3>
                       <Activity className="text-neutral-600" />
                    </div>
                    <div className="space-y-4">
                       <div className="flex justify-between items-center p-4 bg-black/20 rounded-2xl">
                          <span className="text-neutral-400 text-sm font-medium">Gifts Shared</span>
                          <span className="text-white font-bold">{currentUser.soldItemIds.length}</span>
                       </div>
                       <div className="flex justify-between items-center p-4 bg-black/20 rounded-2xl">
                          <span className="text-neutral-400 text-sm font-medium">Nodes Linked</span>
                          <span className="text-white font-bold">{currentUser.purchasedItemIds.length}</span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

      {currentView === AppView.MARKETPLACE && <Marketplace items={marketItems} onPost={handlePostItem} onDelete={handleDeleteItem} onComment={handleAddComment} onClaim={handleClaimItem} currentUser={currentUser} searchQuery={searchQuery} onNotify={addNotification} onOpenProfile={openUserProfile} />}
      {currentView === AppView.SKILLS && <SkillExchange searchQuery={searchQuery} onNotify={addNotification} onOpenProfile={openUserProfile} />}
      {currentView === AppView.COLLAB && <CollaborationHub currentUser={currentUser} searchQuery={searchQuery} onNotify={addNotification} onOpenProfile={openUserProfile} />}
      {currentView === AppView.PROFILE && <Profile user={currentUser} allMarketItems={marketItems} onUpdateUser={handleUpdateUser} onDeleteItem={handleDeleteItem} onNotify={addNotification} />}
    </Layout>
  );
};

export default App;
