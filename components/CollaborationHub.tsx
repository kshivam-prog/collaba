
import React, { useState, useEffect } from 'react';
import { CollabPost, User as UserType, Notification } from '../types';
import { MOCK_COLLABS } from '../constants';
import { Plus, X, CheckCircle2, Globe, Send, User as UserIcon } from 'lucide-react';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  time: string;
}

interface CollaborationHubProps {
  currentUser: UserType;
  searchQuery: string;
  onNotify: (notif: Omit<Notification, 'id' | 'read' | 'time'>) => void;
  onOpenProfile: (userId: string) => void;
}

const CollaborationHub: React.FC<CollaborationHubProps> = ({ currentUser, searchQuery, onNotify, onOpenProfile }) => {
  const [posts, setPosts] = useState<CollabPost[]>(() => {
    const saved = localStorage.getItem('collaba_collab_posts');
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((p: any) => ({ ...p, memberIds: p.memberIds || [p.authorId] }));
    }
    return MOCK_COLLABS;
  });

  const [chatMessages, setChatMessages] = useState<Record<string, Message[]>>(() => {
    const saved = localStorage.getItem('collaba_collab_chats');
    return saved ? JSON.parse(saved) : {};
  });

  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [showSuccess, setShowSuccess] = useState<string | null>(null);
  const [formData, setFormData] = useState({ title: '', desc: '', skills: '', teamSize: 3 });

  useEffect(() => {
    localStorage.setItem('collaba_collab_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('collaba_collab_chats', JSON.stringify(chatMessages));
  }, [chatMessages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPost: CollabPost = {
      id: `c-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      title: formData.title,
      description: formData.desc,
      neededSkills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
      teamSize: formData.teamSize,
      currentTeamSize: 1,
      createdAt: new Date().toISOString().split('T')[0],
      memberIds: [currentUser.id]
    };

    setPosts([newPost, ...posts]);
    setIsPosting(false);
    setFormData({ title: '', desc: '', skills: '', teamSize: 3 });
    setShowSuccess("Broadcast live! Your team is now forming.");
    onNotify({ title: 'Post Live!', message: `Your initiative "${newPost.title}" is now broadcasting.`, type: 'success' });
    setTimeout(() => setShowSuccess(null), 3000);
  };

  const handleJoin = (postId: string) => {
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    setPosts(prev => prev.map(p => {
      if (p.id === postId && p.currentTeamSize < p.teamSize && !p.memberIds.includes(currentUser.id)) {
        return { ...p, currentTeamSize: p.currentTeamSize + 1, memberIds: [...p.memberIds, currentUser.id] };
      }
      return p;
    }));
    setShowSuccess("You've successfully joined the team!");
    onNotify({ title: 'Team Joined!', message: `You are now a member of "${post.title}".`, type: 'success' });
    setTimeout(() => setShowSuccess(null), 3000);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || !activeChatId) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      senderName: currentUser.name,
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages(prev => ({ ...prev, [activeChatId]: [...(prev[activeChatId] || []), newMessage] }));
    setChatInput('');
  };

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.neededSkills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      {showSuccess && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[110] animate-in slide-in-from-bottom-12">
          <div className="bg-red-950 border border-red-900/50 px-8 py-4 rounded-2xl shadow-2xl flex items-center space-x-4">
            <CheckCircle2 size={24} className="text-red-500" />
            <p className="font-bold tracking-tight text-white">{showSuccess}</p>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <h1 className="text-7xl font-black text-white tracking-tighter leading-none mb-6">Team <span className="text-red-900">Finder</span></h1>
          <p className="text-neutral-500 font-medium max-w-lg text-lg leading-relaxed">Create or join projects with verified peers.</p>
        </div>
        <button onClick={() => setIsPosting(true)} className="obsidian-btn px-12 py-6 rounded-2xl flex items-center justify-center space-x-4 transition-all shadow-2xl font-black text-xl">
          <Plus size={24} />
          <span>Post Initiative</span>
        </button>
      </div>

      {isPosting && (
        <div className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-3xl flex items-center justify-center p-4">
          <div className="bg-[#121212] w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 border border-red-900/20">
            <div className="p-12 bg-neutral-950 border-b border-red-900/10 flex justify-between items-center">
              <h2 className="text-4xl font-black text-white tracking-tight flex items-center gap-4 uppercase italic"><Globe className="text-red-900" /> Launch Initiative</h2>
              <button onClick={() => setIsPosting(false)} className="p-4 bg-neutral-900 rounded-full text-neutral-500 hover:text-white transition-all"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-12 space-y-8">
              <input value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full bg-[#1a1a1a] border border-red-900/10 rounded-xl px-8 py-5 text-white" placeholder="Title" required />
              <textarea value={formData.desc} onChange={(e) => setFormData({...formData, desc: e.target.value})} className="w-full bg-[#1a1a1a] border border-red-900/10 rounded-2xl px-8 py-6 h-40 text-neutral-300" placeholder="Description" required />
              <button type="submit" className="w-full py-5 obsidian-btn rounded-xl font-black text-lg">Publish Signal</button>
            </form>
          </div>
        </div>
      )}

      {activeChatId && (
        <div className="fixed inset-0 z-[130] bg-black/80 backdrop-blur-3xl flex items-center justify-center p-4" onClick={() => setActiveChatId(null)}>
          <div className="bg-[#121212] w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col h-[650px] border border-red-900/20" onClick={(e) => e.stopPropagation()}>
            <div className="p-8 bg-neutral-950 border-b border-red-900/10 flex justify-between items-center text-white">
              <h4 className="font-black text-sm uppercase italic">Team Channel</h4>
              <button onClick={() => setActiveChatId(null)} className="p-3 text-neutral-600 hover:text-white transition-all"><X size={24} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {(chatMessages[activeChatId] || []).map(msg => (
                <div key={msg.id} className={`flex flex-col ${msg.senderId === currentUser.id ? 'items-end' : 'items-start'}`}>
                  <p className="text-[10px] font-black text-neutral-600 mb-2 uppercase">{msg.senderName}</p>
                  <div className={`px-6 py-4 rounded-2xl text-sm ${msg.senderId === currentUser.id ? 'bg-red-900 text-white' : 'bg-neutral-800 text-neutral-400'}`}>{msg.text}</div>
                </div>
              ))}
            </div>
            <form onSubmit={handleSendMessage} className="p-8 bg-neutral-950 border-t border-red-900/10 flex gap-4">
              <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Message..." className="flex-1 bg-neutral-900 rounded-xl px-6 py-4 text-white outline-none" />
              <button type="submit" className="p-4 bg-red-900 text-white rounded-xl"><Send size={24} /></button>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {filteredPosts.map((post) => (
          <div key={post.id} className="pearl-glass rounded-[2.5rem] p-10 flex flex-col h-full hover:border-red-900/40 transition-all duration-500">
            <div className="flex justify-between items-start mb-10">
              <div className="flex items-center space-x-6 cursor-pointer" onClick={() => onOpenProfile(post.authorId)}>
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-neutral-900 border border-red-900/20 flex items-center justify-center">
                  {post.authorAvatar ? <img src={post.authorAvatar} className="w-full h-full object-cover" alt={post.authorName} /> : <UserIcon className="text-neutral-700" size={32} />}
                </div>
                <div>
                  <p className="text-[10px] text-neutral-600 font-black uppercase italic mb-1">Identity Lead</p>
                  <p className="font-black text-white text-xl leading-none italic">{post.authorName}</p>
                </div>
              </div>
            </div>
            <h3 className="text-3xl font-black text-neutral-100 mb-4 uppercase italic tracking-tighter leading-tight">{post.title}</h3>
            <p className="text-neutral-500 text-lg font-medium leading-relaxed mb-10 flex-1 italic uppercase tracking-tighter">{post.description}</p>
            <div className="pt-10 border-t border-red-900/10 flex items-center justify-between">
              <div className="text-sm font-black text-white">{post.currentTeamSize} / {post.teamSize} Joined</div>
              {post.memberIds.includes(currentUser.id) ? (
                <button onClick={() => setActiveChatId(post.id)} className="bg-red-900/10 text-red-500 border border-red-900/20 px-8 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-red-900 hover:text-white transition-all">Secure Sync</button>
              ) : post.currentTeamSize < post.teamSize ? (
                <button onClick={() => handleJoin(post.id)} className="obsidian-btn px-8 py-3 rounded-xl font-black uppercase tracking-widest text-[10px]">Join Node</button>
              ) : <span className="text-neutral-600 font-black uppercase text-[10px] italic">Sync Full</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollaborationHub;
