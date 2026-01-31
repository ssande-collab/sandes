import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserType, ForumPost } from '../types';
import { FORUM_POSTS } from '../constants';
import { Check, Shield, MessageCircle, FileText, Users, Lock, CreditCard, Loader2 } from 'lucide-react';

export const Premium: React.FC = () => {
  const { user, upgradeToPremium, isLoading } = useApp();
  const [showPayment, setShowPayment] = useState(false);
  
  // Payment Form States
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

  // --- COMPONENT: PAYWALL ---
  if (user?.type === UserType.BASIC) {
    if (!showPayment) {
        // SALES PAGE VIEW
        return (
        <div className="max-w-3xl mx-auto py-8 text-center space-y-8 pb-24">
            <div className="space-y-4">
            <div className="inline-flex items-center justify-center p-4 bg-blue-100 rounded-full mb-4">
                <Shield size={48} className="text-blue-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Inquilino <span className="text-blue-600">Premium</span>
            </h2>
            <p className="text-slate-600 text-lg max-w-xl mx-auto">
                Consigue el mejor piso antes que nadie y protege tus derechos con asesoría legal experta.
            </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden max-w-md mx-auto relative transform transition-transform hover:-translate-y-1">
            <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-blue-400 to-blue-600"></div>
            <div className="p-8 space-y-6">
                <div className="flex items-baseline justify-center space-x-1">
                <span className="text-5xl font-bold text-slate-900">$9.99</span>
                <span className="text-slate-500 font-medium">/mes</span>
                </div>
                
                <ul className="space-y-4 text-left">
                {[
                    { icon: MessageCircle, text: 'Revisión de tu contrato de alquiler' },
                    { icon: Check, text: 'Alerta temprana de pisos baratos' },
                    { icon: FileText, text: 'Plantillas para reclamar fianza' },
                    { icon: Users, text: 'Acceso a lista de propietarios verificados' },
                ].map((benefit, idx) => (
                    <li key={idx} className="flex items-center space-x-3 text-slate-700">
                    <div className="bg-green-100 p-1 rounded-full text-green-600">
                        <benefit.icon size={16} />
                    </div>
                    <span className="font-medium">{benefit.text}</span>
                    </li>
                ))}
                </ul>

                <button 
                onClick={() => setShowPayment(true)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center space-x-2"
                >
                <span>Hacerme Premium</span>
                </button>
                <p className="text-xs text-slate-400">Sin permanencia. Cancela cuando encuentres piso.</p>
            </div>
            </div>
        </div>
        );
    } else {
        // PAYMENT FORM VIEW
        return (
            <div className="max-w-md mx-auto py-8 px-4 pb-24">
                <button 
                    onClick={() => setShowPayment(false)} 
                    className="mb-6 text-slate-500 hover:text-slate-800 text-sm font-medium flex items-center"
                >
                    ← Volver
                </button>
                
                <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
                    <div className="bg-slate-900 p-6 text-white">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg">Detalles del pago</h3>
                            <div className="bg-white/10 p-2 rounded-lg">
                                <CreditCard size={20} />
                            </div>
                        </div>
                        <div className="text-3xl font-bold">$9.99</div>
                        <div className="text-slate-400 text-sm">Plan Mensual Inquilino Premium</div>
                    </div>
                    
                    <div className="p-6 space-y-6">
                         {/* Mock Card Input */}
                         <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Número de Tarjeta</label>
                                <div className="relative">
                                    <input 
                                        type="text" 
                                        placeholder="0000 0000 0000 0000" 
                                        maxLength={19}
                                        value={cardNumber}
                                        onChange={(e) => {
                                            const v = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
                                            setCardNumber(v);
                                        }}
                                        className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    />
                                    <CreditCard className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Expiración</label>
                                    <input 
                                        type="text" 
                                        placeholder="MM/YY" 
                                        maxLength={5}
                                        value={expiry}
                                        onChange={(e) => setExpiry(e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-center"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">CVC</label>
                                    <input 
                                        type="password" 
                                        placeholder="123" 
                                        maxLength={3}
                                        value={cvc}
                                        onChange={(e) => setCvc(e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-center"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Titular</label>
                                <input 
                                    type="text" 
                                    placeholder="Como aparece en la tarjeta" 
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                />
                            </div>
                         </div>

                         <button 
                            onClick={upgradeToPremium}
                            disabled={isLoading || cardNumber.length < 16}
                            className={`w-full font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 ${
                                isLoading || cardNumber.length < 16 
                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none' 
                                : 'bg-slate-900 text-white hover:bg-black shadow-slate-200'
                            }`}
                         >
                            {isLoading ? (
                                <>
                                   <Loader2 className="animate-spin" size={20} />
                                   <span>Procesando pago...</span>
                                </>
                            ) : (
                                <span>Pagar $9.99</span>
                            )}
                         </button>
                         <div className="flex justify-center items-center space-x-2 text-xs text-slate-400">
                             <Lock size={12} />
                             <span>Pagos seguros con Stripe SSL</span>
                         </div>
                    </div>
                </div>
            </div>
        )
    }
  }

  // --- COMPONENT: PREMIUM CONTENT DASHBOARD ---
  return (
    <div className="space-y-8 pb-20">
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-3xl p-6 md:p-8 text-white flex justify-between items-center shadow-xl">
        <div>
          <h2 className="text-2xl font-bold mb-2 flex items-center">
            <Shield className="mr-2 text-yellow-400 fill-yellow-400" /> Panel Premium
          </h2>
          <p className="text-blue-100">Disfruta de todas las ventajas de inquilino verificado.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Resource Center */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
              <FileText className="mr-2 text-blue-600" size={20} />
              Tus Documentos
            </h3>
            <div className="space-y-3">
              {['Modelo Rescisión Contrato', 'Reclamación de Fianza', 'Inventario de Entrada', 'Checklist Mudanza'].map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer transition-colors group">
                  <div className="flex items-center space-x-3">
                    <div className="bg-red-100 text-red-500 p-1.5 rounded text-xs font-bold">PDF</div>
                    <span className="text-sm font-medium text-slate-700 group-hover:text-blue-600 truncate max-w-[150px]">{doc}</span>
                  </div>
                  <Users size={16} className="text-slate-300" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
             <h3 className="font-bold text-lg text-blue-900 mb-2 flex items-center">
              <MessageCircle className="mr-2" size={20} />
              Chat Legal (Abogados)
            </h3>
            <p className="text-sm text-blue-700 mb-4">Resuelve dudas sobre tu alquiler en tiempo real.</p>
            <div className="bg-white rounded-lg h-48 border border-blue-100 p-3 mb-3 overflow-y-auto">
              <div className="text-xs text-slate-400 text-center mb-2">Hoy</div>
              <div className="flex flex-col space-y-2">
                <div className="bg-slate-100 self-start p-2 rounded-lg rounded-tl-none text-sm max-w-[85%]">
                   ¿Puede el casero subirme el alquiler este año?
                </div>
                <div className="bg-blue-100 text-blue-900 self-end p-2 rounded-lg rounded-tr-none text-sm max-w-[85%]">
                   Hola. Depende de la fecha de tu contrato y el IPC, pero actualmente hay un tope del...
                </div>
              </div>
            </div>
            <input 
              type="text" 
              placeholder="Escribe tu consulta..."
              className="w-full text-sm p-3 rounded-lg border border-blue-200 focus:outline-none focus:border-blue-400 shadow-sm"
            />
          </div>
        </div>

        {/* Forum Feed */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-lg text-slate-900">Foro de Inquilinos</h3>
              <button className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 font-medium shadow-sm">
                Nuevo Hilo
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {FORUM_POSTS.map(post => (
                <div key={post.id} className="p-6 hover:bg-slate-50 transition-colors cursor-pointer">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold uppercase tracking-wide ${post.isLegal ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'}`}>
                      {post.isLegal ? 'Legal' : 'Comunidad'}
                    </span>
                    <span className="text-xs text-slate-500">Publicado por <b>{post.author}</b></span>
                  </div>
                  <h4 className="font-bold text-slate-800 mb-1 text-lg">{post.title}</h4>
                  <p className="text-sm text-slate-600 mb-3 line-clamp-2">{post.content}</p>
                  <div className="flex items-center space-x-4 text-slate-400 text-sm">
                    <span className="flex items-center hover:text-blue-600"><Check size={16} className="mr-1" /> {post.likes}</span>
                    <span className="flex items-center hover:text-blue-600"><MessageCircle size={16} className="mr-1" /> {post.replies} respuestas</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};