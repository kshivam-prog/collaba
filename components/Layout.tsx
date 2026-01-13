
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AppView, User, Notification } from '../types';
import { 
  Home, 
  ShoppingBag, 
  BookOpen, 
  Users, 
  User as UserIcon,
  LogOut,
  Bell,
  Search,
  Command,
  Menu,
  X,
  Sparkles,
  GripVertical
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeView: AppView;
  setView: (view: AppView) => void;
  user: User;
  onLogout: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  notifications: Notification[];
  onMarkRead: () => void;
}

const NavItem = ({ view, icon: Icon, label, active, onClick, mobile = false }: any) => {
  if (mobile) {
    return (
      <button 
        onClick={onClick}
        className={`flex flex-col items-center justify-center space-y-1 w-full py-3 transition-all ${active ? 'text-white' : 'text-neutral-500'}`}
      >
        <div className={`p-1 rounded-xl transition-all ${active ? 'bg-white/10' : ''}`}>
           <Icon size={24} strokeWidth={active ? 2.5 : 2} />
        </div>
        <span className="text-[10px] font-medium tracking-wide">{label}</span>
      </button>
    );
  }

  return (
    <button 
      onClick={onClick}
      className={`
        w-full flex items-center space-x-4 px-4 py-3 rounded-2xl transition-all duration-200 group
        ${active ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.15)]' : 'text-neutral-400 hover:text-white hover:bg-white/5'}
      `}
    >
      <Icon size={22} className={active ? 'text-black' : 'group-hover:text-white'} strokeWidth={active ? 2.5 : 2} />
      <span className="font-semibold text-sm tracking-wide truncate">{label}</span>
      {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-black shrink-0"></div>}
    </button>
  );
};

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeView, 
  setView, 
  user, 
  onLogout, 
  searchQuery, 
  setSearchQuery,
  notifications,
  onMarkRead
}) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  
  // Resizable Sidebar State
  const [sidebarWidth, setSidebarWidth] = useState(288); // Default w-72 (18rem * 16px)
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const startResizing = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  }, []);

  const stopResizing = useCallback(() => {
    setIsResizing(false);
  }, []);

  const resize = useCallback(
    (mouseMoveEvent: MouseEvent) => {
      if (isResizing) {
        const newWidth = mouseMoveEvent.clientX;
        // Min width 200px, Max width 600px
        if (newWidth >= 200 && newWidth <= 600) {
          setSidebarWidth(newWidth);
        }
      }
    },
    [isResizing]
  );

  useEffect(() => {
    if (isResizing) {
      window.addEventListener("mousemove", resize);
      window.addEventListener("mouseup", stopResizing);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      window.removeEventListener("mousemove", resize);
      window.removeEventListener("mouseup", stopResizing);
      document.body.style.cursor = 'default';
      document.body.style.userSelect = 'auto';
    }
    return () => {
      window.removeEventListener("mousemove", resize);
      window.removeEventListener("mouseup", stopResizing);
      document.body.style.cursor = 'default';
      document.body.style.userSelect = 'auto';
    };
  }, [isResizing, resize, stopResizing]);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="flex h-screen overflow-hidden bg-black/20 backdrop-blur-3xl">
      
      {/* Desktop Sidebar (Resizable) */}
      <aside 
        ref={sidebarRef}
        className="hidden md:flex flex-col h-full glass-nav p-6 z-50 relative group"
        style={{ width: sidebarWidth, transition: isResizing ? 'none' : 'width 0.1s ease-out' }}
      >
        <div className="flex items-center space-x-3 px-2 mb-10 overflow-hidden">
          <div className="w-10 h-10 bg-gradient-to-tr from-red-600 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/20 shrink-0">
            <Sparkles className="text-white" size={20} fill="white" />
          </div>
          <span className="text-xl font-bold tracking-tight truncate">Collaba</span>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto custom-scrollbar">
          <NavItem 
            view={AppView.FEED} 
            icon={Home} 
            label="Pulse Feed" 
            active={activeView === AppView.FEED} 
            onClick={() => setView(AppView.FEED)} 
          />
          <NavItem 
            view={AppView.MARKETPLACE} 
            icon={ShoppingBag} 
            label="Marketplace" 
            active={activeView === AppView.MARKETPLACE} 
            onClick={() => setView(AppView.MARKETPLACE)} 
          />
          <NavItem 
            view={AppView.SKILLS} 
            icon={BookOpen} 
            label="Skill Forge" 
            active={activeView === AppView.SKILLS} 
            onClick={() => setView(AppView.SKILLS)} 
          />
          <NavItem 
            view={AppView.COLLAB} 
            icon={Users} 
            label="Team Sync" 
            active={activeView === AppView.COLLAB} 
            onClick={() => setView(AppView.COLLAB)} 
          />
        </nav>

        <div className="pt-6 border-t border-white/10 space-y-4">
          <div 
            onClick={() => setView(AppView.PROFILE)}
            className="flex items-center space-x-3 p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 cursor-pointer transition-all"
          >
             <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 overflow-hidden shrink-0">
                {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : <UserIcon size={20} />}
             </div>
             <div className="flex-1 overflow-hidden">
                <p className="text-sm font-bold text-white truncate">{user.name}</p>
                <p className="text-[10px] text-neutral-400 font-medium uppercase tracking-wider truncate">{user.university}</p>
             </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full py-3 flex items-center justify-center space-x-2 text-xs font-bold text-red-500 hover:bg-red-500/10 rounded-xl transition-colors"
          >
            <LogOut size={14} />
            <span className="truncate">DISCONNECT</span>
          </button>
        </div>

        {/* Resize Handle */}
        <div 
          className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-red-500/50 active:bg-red-500 transition-colors z-[60]"
          onMouseDown={startResizing}
        >
          {/* Visual indicator on hover */}
          <div className="absolute right-[2px] top-1/2 -translate-y-1/2 h-8 w-0.5 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative h-full overflow-hidden">
        
        {/* Header */}
        <header className="h-20 shrink-0 flex items-center justify-between px-6 md:px-10 border-b border-white/5 bg-black/40 backdrop-blur-xl z-40 sticky top-0">
           <div className="flex items-center md:hidden space-x-4">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                <Sparkles size={16} className="text-white" fill="white" />
              </div>
              <span className="font-bold text-lg">Collaba</span>
           </div>

           {/* Desktop Search */}
           <div className="hidden md:flex items-center flex-1 max-w-xl">
              <div className="relative w-full group">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-white transition-colors" size={18} />
                 <input 
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder="Search nodes, signals, or peers..."
                   className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-sm font-medium focus:bg-white/10 transition-all placeholder:text-neutral-600"
                 />
                 <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-1 pointer-events-none">
                    <span className="text-[10px] bg-white/10 border border-white/5 rounded px-1.5 py-0.5 text-neutral-400 font-mono">⌘</span>
                    <span className="text-[10px] bg-white/10 border border-white/5 rounded px-1.5 py-0.5 text-neutral-400 font-mono">K</span>
                 </div>
              </div>
           </div>

           {/* Actions */}
           <div className="flex items-center space-x-4 md:space-x-6">
              <div className="relative">
                 <button 
                   onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                   className="relative p-3 rounded-full hover:bg-white/10 transition-colors text-neutral-400 hover:text-white"
                 >
                    <Bell size={20} />
                    {unreadCount > 0 && (
                      <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_#ef4444]"></span>
                    )}
                 </button>
                 
                 {/* Notification Dropdown */}
                 {showNotifDropdown && (
                   <div className="absolute right-0 top-14 w-80 glass-panel rounded-2xl shadow-2xl p-4 animate-in slide-in-from-top-4 fade-in z-50">
                      <div className="flex justify-between items-center mb-4 px-2">
                        <h4 className="text-sm font-bold text-white">Notifications</h4>
                        <button onClick={onMarkRead} className="text-[10px] font-bold text-neutral-400 hover:text-white uppercase">Mark Read</button>
                      </div>
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <p className="text-center text-xs text-neutral-500 py-4">No new signals</p>
                        ) : (
                          notifications.map(n => (
                            <div key={n.id} className={`p-3 rounded-xl flex gap-3 ${n.read ? 'opacity-50' : 'bg-white/5'}`}>
                               <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0"></div>
                               <div>
                                  <p className="text-xs font-bold text-white leading-tight">{n.title}</p>
                                  <p className="text-[10px] text-neutral-400 mt-1">{n.message}</p>
                               </div>
                            </div>
                          ))
                        )}
                      </div>
                   </div>
                 )}
              </div>
              
              <div className="md:hidden">
                 <div onClick={() => setView(AppView.PROFILE)} className="w-8 h-8 rounded-full bg-neutral-800 overflow-hidden border border-white/10">
                    {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : <UserIcon size={16} className="m-auto mt-1 text-neutral-400" />}
                 </div>
              </div>
           </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-0">
           <div className="max-w-7xl mx-auto p-6 md:p-10 pb-32">
             {children}
           </div>
        </div>

        {/* Mobile Tab Bar */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-3xl border-t border-white/10 pb-safe z-50">
           <div className="flex justify-around items-center px-2">
              <NavItem view={AppView.FEED} icon={Home} label="Feed" active={activeView === AppView.FEED} onClick={() => setView(AppView.FEED)} mobile />
              <NavItem view={AppView.MARKETPLACE} icon={ShoppingBag} label="Market" active={activeView === AppView.MARKETPLACE} onClick={() => setView(AppView.MARKETPLACE)} mobile />
              <div className="w-1"></div> {/* Spacer for central button effect if needed */}
              <NavItem view={AppView.SKILLS} icon={BookOpen} label="Skills" active={activeView === AppView.SKILLS} onClick={() => setView(AppView.SKILLS)} mobile />
              <NavItem view={AppView.COLLAB} icon={Users} label="Team" active={activeView === AppView.COLLAB} onClick={() => setView(AppView.COLLAB)} mobile />
           </div>
        </div>

      </main>
    </div>
  );
};

export default Layout;
