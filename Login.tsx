import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Home, Loader2, CheckCircle2 } from 'lucide-react';

export const Login: React.FC = () => {
  const { loginWithGoogle, isLoading } = useApp();
  const [step, setStep] = useState<'IDLE' | 'LOADING' | 'SUCCESS'>('IDLE');

  const handleLogin = async () => {
    setStep('LOADING');
    await loginWithGoogle();
    setStep('SUCCESS');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6">
      <div className="w-full max-w-sm space-y-10">
        
        {/* Header Branding */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-blue-600 text-white p-5 rounded-[2.5rem] shadow-2xl shadow-blue-200 animate-bounce-slow">
              <Home size={56} strokeWidth={1.5} />
            </div>
          </div>
          <div>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">CASA<span className="text-blue-600">+</span></h1>
            <p className="mt-4 text-slate-500 font-medium text-lg leading-tight">Alquileres económicos y gestión de comunidad real.</p>
          </div>
        </div>

        {/* Google Registration Button */}
        <div className="space-y-6 pt-4">
          <button 
            onClick={handleLogin}
            disabled={step !== 'IDLE'}
            className={`w-full relative flex items-center justify-center h-16 rounded-[1.25rem] transition-all transform active:scale-95 shadow-lg ${
                step === 'IDLE' 
                ? 'bg-white border-2 border-slate-100 hover:bg-slate-50 text-slate-700 font-bold' 
                : 'bg-slate-50 border-none'
            }`}
          >
            {step === 'LOADING' ? (
              <div className="flex items-center space-x-3">
                <Loader2 className="animate-spin text-blue-600" size={24} />
                <span className="text-slate-600">Verificando cuenta...</span>
              </div>
            ) : step === 'SUCCESS' ? (
              <div className="flex items-center space-x-3 text-green-600">
                <CheckCircle2 size={24} />
                <span>Acceso concedido</span>
              </div>
            ) : (
              <>
                <div className="absolute left-6 w-7 h-7">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-full h-full">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                    <path fill="#34A853" d="M24 48c6.48 0 12.01-2.09 15.61-5.68l-7.73-6c-2.15 1.44-4.92 2.3-7.88 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                  </svg>
                </div>
                <span className="text-xl">Continuar con Google</span>
              </>
            )}
          </button>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100"></div>
            </div>
            <div className="relative flex justify-center text-sm font-bold">
              <span className="px-4 bg-white text-slate-300">PLATAFORMA SEGURA</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center">
             <div className="p-4 bg-slate-50 rounded-2xl">
                 <div className="text-blue-600 font-black text-lg">100%</div>
                 <div className="text-[10px] text-slate-400 font-bold uppercase">Gratis registro</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl">
                 <div className="text-blue-600 font-black text-lg">Encriptado</div>
                 <div className="text-[10px] text-slate-400 font-bold uppercase">Pagos SEPA</div>
             </div>
          </div>
        </div>

        <p className="text-center text-xs text-slate-300 px-8 leading-relaxed">
          CASA+ utiliza la API de Google para una autenticación rápida y segura. Al entrar, confirmas que eres mayor de edad.
        </p>
      </div>
    </div>
  );
};