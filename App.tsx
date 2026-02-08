
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { PlusCircle, Home, User, Bell, Palette, MessageCircle, Share2, Check } from 'lucide-react';
import { store, ThemeColor } from './store';
import Timeline from './components/Timeline';
import EventForm from './components/EventForm';
import EventDetail from './components/EventDetail';
import TagView from './components/TagView';

const THEME_MAP: Record<ThemeColor, string> = {
  pink: 'pink',
  blue: 'blue',
  purple: 'purple',
  green: 'emerald',
  orange: 'orange'
};

const Header: React.FC = () => {
  const [theme, setTheme] = useState(store.getTheme());
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return store.subscribe(() => setTheme(store.getTheme()));
  }, []);

  const colorClass = THEME_MAP[theme];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="pt-8 pb-4 px-6 bg-white sticky top-0 z-40 border-b border-slate-50">
      <div className="flex justify-between items-center max-w-lg mx-auto">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Mermer</h1>
          <div className={`h-1 w-4 bg-${colorClass}-500 rounded-full mt-0.5`}></div>
        </div>
        <div className="flex items-center gap-1.5">
          <button 
            onClick={handleShare}
            className="p-2.5 rounded-full hover:bg-slate-50 text-slate-400 transition-all flex items-center justify-center"
          >
            {copied ? <Check size={18} className="text-green-500" /> : <Share2 size={18} />}
          </button>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-full hover:bg-slate-50 text-slate-400 transition-all relative"
          >
            <Bell size={18} />
            <span className={`absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-${colorClass}-500 rounded-full border border-white`}></span>
          </button>
          <button 
            className="p-2.5 rounded-full hover:bg-slate-50 text-slate-400 transition-all"
            onClick={() => setShowThemePicker(!showThemePicker)}
          >
            <Palette size={18} />
          </button>
        </div>
      </div>
      
      {showThemePicker && (
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 no-scrollbar animate-in slide-in-from-top-2 fade-in duration-200 max-w-lg mx-auto">
          {(['pink', 'blue', 'purple', 'green', 'orange'] as ThemeColor[]).map(t => (
            <button 
              key={t}
              onClick={() => {
                store.setTheme(t);
                setShowThemePicker(false);
              }}
              className={`w-8 h-8 rounded-full flex-shrink-0 bg-${THEME_MAP[t]}-500 border-2 ${theme === t ? 'border-slate-900' : 'border-transparent'} shadow-sm transition-all`}
            />
          ))}
        </div>
      )}

      {showNotifications && (
        <div className="absolute right-6 top-20 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 animate-in zoom-in-95 fade-in duration-200 z-50">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">最新互动</h3>
            <button onClick={() => setShowNotifications(false)} className="text-slate-300 hover:text-slate-500">
              <PlusCircle size={14} className="rotate-45" />
            </button>
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className={`w-8 h-8 rounded-full bg-${colorClass}-50 flex items-center justify-center text-${colorClass}-500 flex-shrink-0`}>
                <MessageCircle size={14} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-700 leading-tight">Ta 悄悄回复了你关于“排骨”的评论</p>
                <p className="text-[9px] text-slate-300 mt-1 uppercase">2m ago</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className={`w-8 h-8 rounded-full bg-${colorClass}-50 flex items-center justify-center text-${colorClass}-500 flex-shrink-0`}>
                <Bell size={14} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-700 leading-tight">Ta 记了一笔新账：早起没做早饭</p>
                <p className="text-[9px] text-slate-300 mt-1 uppercase">1h ago</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

const Navbar: React.FC = () => {
  const [currentUser, setCurrentUser] = useState(store.getCurrentUser());
  const [theme, setTheme] = useState(store.getTheme());

  useEffect(() => {
    return store.subscribe(() => {
      setCurrentUser(store.getCurrentUser());
      setTheme(store.getTheme());
    });
  }, []);

  const colorClass = THEME_MAP[theme];

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md border border-slate-200/50 px-8 py-3 rounded-full flex gap-12 items-center z-50 shadow-xl">
      <Link to="/" className="text-slate-300 hover:text-slate-900 transition-all">
        <Home size={20} />
      </Link>
      <Link to="/new" className={`bg-${colorClass}-500 p-3 rounded-2xl text-white shadow-lg shadow-${colorClass}-200 transform active:scale-90 transition-all`}>
        <PlusCircle size={22} />
      </Link>
      <button onClick={() => store.toggleUser()} className="text-slate-300 hover:text-slate-900 transition-all">
        <User size={20} />
      </button>
    </nav>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50/30">
        <div className="max-w-lg mx-auto bg-white min-h-screen shadow-sm relative">
          <Routes>
            <Route path="/" element={
              <>
                <Header />
                <Timeline />
              </>
            } />
            <Route path="/new" element={<EventForm />} />
            <Route path="/event/:id" element={<EventDetail />} />
            <Route path="/tag/:tagName" element={<TagView />} />
          </Routes>
          <Navbar />
        </div>
      </div>
    </Router>
  );
};

export default App;
