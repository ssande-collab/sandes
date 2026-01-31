import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StarRating } from '../components/StarRating';
import { ShieldCheck, Calendar, LogOut, CheckCircle2, Receipt, CreditCard, Loader2, CheckCircle } from 'lucide-react';

export const Profile: React.FC = () => {
  const { user, logout, isCommunityPaid, setCommunityPaid } = useApp();
  const [isPaying, setIsPaying] = useState(false);

  if (!user) return null;

  const handlePayCommunity = () => {
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      setCommunityPaid(true);
    }, 2500);
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Header Profile */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 flex flex-col items-center text-center">
        <div className="relative mb-4">
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="w-24 h-24 rounded-full border-4 border-blue-50 object-cover"
          />
          <div className="absolute bottom-0 right-0 bg-blue-600 text-white p-1 rounded-full border-2 border-white">
            <CheckCircle2 size={18} />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
        <p className="text-slate-500 text-sm mb-3">{user.email}</p>
        <StarRating rating={user.reputation} size={16} />
        
        <div className="mt-6 flex gap-2 w-full">
          <div className="flex-1 bg-slate-50 p-3 rounded-2xl">
            <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Nivel</div>
            <div className="text-blue-600 font-bold">{user.type}</div>
          </div>
          <div className="flex-1 bg-slate-50 p-3 rounded-2xl">
            <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Verificado</div>
            <div className="text-green-600 font-bold">SI</div>
          </div>
        </div>
      </div>

      {/* Community Payments */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Receipt className="text-blue-600" size={24} />
            <h3 className="font-bold text-lg">Pagos Comunidad</h3>
          </div>
          <span className="text-xs font-bold text-slate-400">MES ACTUAL</span>
        </div>

        {isCommunityPaid ? (
          <div className="bg-green-50 border border-green-100 p-4 rounded-2xl flex items-center space-x-3 text-green-700">
            <CheckCircle size={24} />
            <div>
              <div className="font-bold">Pago completado</div>
              <div className="text-xs opacity-80">Recibo: #CASA-2024-001 - 45.00€</div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div>
                <div className="font-bold text-slate-900">Cuota Comunidad</div>
                <div className="text-xs text-slate-500">Vencimiento: 05/Mayo/2024</div>
              </div>
              <div className="text-xl font-black text-slate-900">45.00€</div>
            </div>

            <button 
              onClick={handlePayCommunity}
              disabled={isPaying}
              className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 active:scale-95 transition-all disabled:opacity-70"
            >
              {isPaying ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  <span>Procesando...</span>
                </>
              ) : (
                <>
                  <CreditCard size={20} />
                  <span>Pagar Ahora</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Reviews & Bio */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
        <h3 className="font-bold text-lg mb-2">Sobre mí</h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">
          "{user.bio}"
        </p>
        
        <h3 className="font-bold text-lg mb-4">Reseñas de Propietarios</h3>
        <div className="space-y-4">
          {user.reviews.length > 0 ? user.reviews.map(r => (
            <div key={r.id} className="p-4 bg-slate-50 rounded-2xl text-sm border border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-slate-800">{r.authorName}</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold">{r.date}</span>
              </div>
              <p className="text-slate-600 italic">"{r.comment}"</p>
            </div>
          )) : (
            <p className="text-slate-400 text-center py-4 italic text-sm">No hay reseñas todavía.</p>
          )}
        </div>
      </div>

      {/* Logout */}
      <button 
        onClick={logout}
        className="w-full py-4 text-red-600 font-bold border-2 border-red-50 rounded-2xl bg-red-50/50 hover:bg-red-50 transition-colors flex items-center justify-center"
      >
        <LogOut size={20} className="mr-2" /> Cerrar Sesión
      </button>
    </div>
  );
};