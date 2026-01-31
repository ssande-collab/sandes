import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, User, ShieldCheck, LogOut, Menu, X, Bell } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, navigate, currentView, logout } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  if (!user && currentView === 'LOGIN') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Dynamic Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('HOME')}>
            <div className="bg-blue-600 text-white p-1.5 rounded-xl shadow-lg shadow-blue-100">
              <Home size={22} />
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tight">CASA+</span>
          </div>

          <div className="flex items-center space-x-4">
             <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                <Bell size={22} />
             </button>
             <div className="md:hidden">
                 <button 
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="p-2 text-slate-900"
                 >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                 </button>
             </div>
             
             {/* Desktop Nav */}
             <nav className="hidden md:flex items-center space-x-6 mr-4">
                <button onClick={() => navigate('HOME')} className={`text-sm font-bold ${currentView === 'HOME' ? 'text-blue-600' : 'text-slate-500'}`}>Explorar</button>
                <button onClick={() => navigate('PREMIUM')} className={`text-sm font-bold ${currentView === 'PREMIUM' ? 'text-blue-600' : 'text-slate-500'}`}>Comunidad</button>
                <button 
                   onClick={() => navigate('PROFILE')}
                   className="flex items-center space-x-2 bg-slate-100 p-1 pr-3 rounded-full hover:bg-slate-200 transition-all"
                >
                   <img src={user?.avatar} className="w-8 h-8 rounded-full" />
                   <span className="text-sm font-bold text-slate-700">{user?.name.split(' ')[0]}</span>
                </button>
             </nav>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 p-4 space-y-3 shadow-xl absolute w-full z-40 animate-in slide-in-from-top">
            <button onClick={() => {navigate('HOME'); setIsMobileMenuOpen(false)}} className="w-full text-left p-4 bg-slate-50 rounded-2xl font-bold flex items-center"><Home size={20} className="mr-3 text-blue-600" /> Explorar</button>
            <button onClick={() => {navigate('PREMIUM'); setIsMobileMenuOpen(false)}} className="w-full text-left p-4 bg-slate-50 rounded-2xl font-bold flex items-center"><ShieldCheck size={20} className="mr-3 text-blue-600" /> Comunidad</button>
            <button onClick={() => {navigate('PROFILE'); setIsMobileMenuOpen(false)}} className="w-full text-left p-4 bg-slate-50 rounded-2xl font-bold flex items-center"><User size={20} className="mr-3 text-blue-600" /> Mi Perfil</button>
            <button onClick={logout} className="w-full text-left p-4 text-red-500 font-bold flex items-center"><LogOut size={20} className="mr-3" /> Cerrar Sesión</button>
          </div>
        )}
      </header>

      {/* Main Viewport */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 pt-6">
        {children}
      </main>

      {/* Persistent Bottom Nav (App Experience) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-100 h-20 flex items-center justify-around px-4 z-50 shadow-[0_-10px_20px_rgba(0,0,0,0.03)]">
          <button 
            onClick={() => navigate('HOME')}
            className={`flex flex-col items-center space-y-1 transition-all ${currentView === 'HOME' || currentView === 'LISTING_DETAIL' ? 'text-blue-600 scale-110' : 'text-slate-300'}`}
          >
            <Home size={24} strokeWidth={currentView === 'HOME' ? 2.5 : 2} />
            <span className="text-[10px] font-black uppercase tracking-widest">Inicio</span>
          </button>
          
          <button 
             onClick={() => navigate('PREMIUM')}
             className={`flex flex-col items-center space-y-1 transition-all ${currentView === 'PREMIUM' ? 'text-blue-600 scale-110' : 'text-slate-300'}`}
          >
            <ShieldCheck size={24} strokeWidth={currentView === 'PREMIUM' ? 2.5 : 2} />
            <span className="text-[10px] font-black uppercase tracking-widest">Premium</span>
          </button>

          <button 
             onClick={() => navigate('PROFILE')}
             className={`flex flex-col items-center space-y-1 transition-all ${currentView === 'PROFILE' ? 'text-blue-600 scale-110' : 'text-slate-300'}`}
          >
            <User size={24} strokeWidth={currentView === 'PROFILE' ? 2.5 : 2} />
            <span className="text-[10px] font-black uppercase tracking-widest">Perfil</span>
          </button>
      </div>
    </div>
  );
};