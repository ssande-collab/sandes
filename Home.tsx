import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, MapPin, Euro, BedDouble, Bath, Maximize } from 'lucide-react';

export const Home: React.FC = () => {
  const { listings, selectListing } = useApp();
  const [maxPrice, setMaxPrice] = useState<number>(800);
  const [search, setSearch] = useState('');

  const filteredListings = listings.filter(l => {
    const matchesSearch = l.location.toLowerCase().includes(search.toLowerCase()) || 
                          l.title.toLowerCase().includes(search.toLowerCase());
    const matchesPrice = l.price <= maxPrice;
    return matchesSearch && matchesPrice;
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(price);
  };

  return (
    <div className="space-y-6 pb-24 md:pb-0">
      {/* Search & Filter Header */}
      <div className="bg-white p-4 md:p-5 rounded-3xl shadow-sm border border-slate-100 space-y-4 md:space-y-5">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="¿Dónde buscas alquilar?" 
            className="w-full pl-12 pr-4 py-3 md:py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-800 placeholder-slate-400 font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="space-y-3">
            <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                <span className="flex items-center"><Euro size={16} className="mr-1"/> Alquiler máx.</span>
                <span className="text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">{formatPrice(maxPrice)}/mes</span>
            </div>
            <input 
                type="range" 
                min="200" 
                max="1200" 
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
        </div>
      </div>

      <div className="flex justify-between items-end px-2">
        <h2 className="text-xl font-bold text-slate-900">Alquileres económicos</h2>
        <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-md">{filteredListings.length} disp.</span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredListings.map(listing => (
          <div 
            key={listing.id} 
            onClick={() => selectListing(listing)}
            className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col h-full"
          >
            {/* Height optimized for mobile (h-56) vs desktop (h-64) */}
            <div className="relative h-56 md:h-64 overflow-hidden">
              <img 
                src={listing.image} 
                alt={listing.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent h-1/2"></div>
              <div className="absolute bottom-4 left-4 text-white">
                 <div className="text-2xl font-bold">{formatPrice(listing.price)}<span className="text-sm font-normal opacity-80">/mes</span></div>
                 <div className="flex items-center text-sm font-medium opacity-90">
                    <MapPin size={14} className="mr-1" /> {listing.location}
                 </div>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-bold text-slate-900 text-lg leading-tight mb-3 line-clamp-1">
                {listing.title}
              </h3>
              
              <div className="grid grid-cols-3 gap-2 mb-4 border-b border-slate-50 pb-4">
                 <div className="flex flex-col items-center justify-center p-2 bg-slate-50 rounded-xl">
                    <BedDouble size={20} className="text-slate-400 mb-1" />
                    <span className="text-xs font-bold text-slate-700">{listing.bedrooms === 0 ? 'Estudio' : `${listing.bedrooms} Hab.`}</span>
                 </div>
                 <div className="flex flex-col items-center justify-center p-2 bg-slate-50 rounded-xl">
                    <Bath size={20} className="text-slate-400 mb-1" />
                    <span className="text-xs font-bold text-slate-700">{listing.bathrooms} Baño</span>
                 </div>
                 <div className="flex flex-col items-center justify-center p-2 bg-slate-50 rounded-xl">
                    <Maximize size={20} className="text-slate-400 mb-1" />
                    <span className="text-xs font-bold text-slate-700">{listing.sqMeters} m²</span>
                 </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto">
                 {listing.tags.slice(0, 3).map(tag => (
                   <span key={tag} className="text-[10px] uppercase tracking-wider font-semibold bg-blue-50 text-blue-700 px-2 py-1 rounded-md">
                     {tag}
                   </span>
                 ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};