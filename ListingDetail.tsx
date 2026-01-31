import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, MapPin, Share2, BedDouble, Bath, Maximize, ShieldCheck, Phone, MessageSquare, CheckCircle } from 'lucide-react';

export const ListingDetail: React.FC = () => {
  const { selectedListing, selectListing } = useApp();
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!selectedListing) return null;

  const handleAction = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(price);
  };

  return (
    <div className="pb-24 md:pb-0">
      {/* Mobile Top Navigation */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md flex items-center px-4 z-40 border-b border-slate-100 md:relative md:bg-transparent md:border-none md:h-auto md:mb-4 md:px-0">
        <button 
            onClick={() => selectListing(null)} 
            className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors"
        >
            <ArrowLeft size={24} className="text-slate-800" />
        </button>
        <span className="font-semibold text-slate-900 ml-2 md:hidden">Detalle del alquiler</span>
      </div>

      {successMsg && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-green-600 text-white px-6 py-3 rounded-full shadow-2xl flex items-center space-x-2 animate-in slide-in-from-top duration-300">
           <CheckCircle size={20} />
           <span className="font-bold text-sm">{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16 md:mt-0">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl overflow-hidden shadow-lg h-72 md:h-[450px] w-full relative group">
            <img 
              src={selectedListing.image} 
              alt={selectedListing.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 flex gap-2">
                 <button className="bg-white/90 p-2 rounded-full shadow-sm hover:scale-110 transition-transform"><Share2 size={20} className="text-slate-700"/></button>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">{selectedListing.title}</h1>
                <div className="flex items-center text-slate-500 font-medium">
                  <MapPin size={20} className="mr-1 text-blue-500" />
                  {selectedListing.location}
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-extrabold text-blue-600">{formatPrice(selectedListing.price)}</div>
                <div className="text-slate-400 font-medium text-sm font-bold">/mes</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 py-6 border-y border-slate-50">
                 <div className="flex flex-col items-center justify-center">
                    <div className="bg-blue-50 p-3 rounded-2xl mb-2">
                         <BedDouble size={24} className="text-blue-600" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Dorm.</span>
                    <span className="text-lg font-bold text-slate-900">{selectedListing.bedrooms === 0 ? 'Estudio' : selectedListing.bedrooms}</span>
                 </div>
                 <div className="flex flex-col items-center justify-center border-x border-slate-100">
                    <div className="bg-blue-50 p-3 rounded-2xl mb-2">
                         <Bath size={24} className="text-blue-600" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Baños</span>
                    <span className="text-lg font-bold text-slate-900">{selectedListing.bathrooms}</span>
                 </div>
                 <div className="flex flex-col items-center justify-center">
                    <div className="bg-blue-50 p-3 rounded-2xl mb-2">
                         <Maximize size={24} className="text-blue-600" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Área</span>
                    <span className="text-lg font-bold text-slate-900">{selectedListing.sqMeters} m²</span>
                 </div>
            </div>

            <div>
                <h3 className="font-bold text-xl text-slate-900 mb-3">Sobre esta vivienda</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                {selectedListing.description}
                </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
               {selectedListing.tags.map(tag => (
                 <span key={tag} className="bg-slate-100 text-slate-600 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider">
                   {tag}
                 </span>
               ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xl sticky top-24">
            <h3 className="font-bold text-slate-900 mb-6 text-lg">Gestionado por</h3>
            
            <div className="flex items-center space-x-4 mb-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <img 
                src={selectedListing.hostAvatar} 
                alt={selectedListing.hostName} 
                className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm" 
              />
              <div>
                <div className="font-bold text-slate-900 flex items-center">
                  {selectedListing.hostName}
                  <ShieldCheck size={16} className="text-blue-500 ml-1" />
                </div>
                <div className="text-xs text-slate-500">Propietario Verificado</div>
              </div>
            </div>

            <div className="space-y-3">
                <button 
                  onClick={() => handleAction('Chat iniciado con el propietario')}
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-100 flex items-center justify-center"
                >
                    <MessageSquare size={20} className="mr-2" /> Chatear ahora
                </button>
                <button 
                  onClick={() => handleAction('Solicitud de visita enviada')}
                  className="w-full bg-white border-2 border-slate-200 text-slate-700 font-bold py-4 rounded-xl hover:bg-slate-50 active:scale-95 transition-all flex items-center justify-center"
                >
                     <Phone size={20} className="mr-2" /> Solicitar Visita
                </button>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-50 text-center">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Ref: {selectedListing.id}ECONOMY-2024</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};