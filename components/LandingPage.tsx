import React from 'react';
import { Translations } from '../types';

interface LandingPageProps {
  translations: Translations;
  onEnter: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ translations, onEnter }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gray-900">
      
      {/* Background Abstract Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-jdu-primary/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px] animation-delay-2000 animate-pulse"></div>
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] bg-teal-500/10 rounded-full blur-[100px]"></div>
        
        {/* Grid Lines */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
      </div>

      <div className="relative z-10 max-w-4xl px-6 text-center">
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-700 bg-gray-800/50 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs font-mono text-gray-300 uppercase tracking-wider">JDU Platform v2.0</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 mb-6 tracking-tight leading-tight">
          {translations.landingTitle}
        </h1>
        
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          {translations.landingSubtitle}
        </p>
        
        <button 
          onClick={onEnter}
          className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-jdu-primary rounded-lg hover:bg-indigo-500 hover:scale-105 focus:outline-none ring-offset-2 focus:ring-2 ring-indigo-500 ring-offset-gray-900"
        >
          <span>{translations.enterPlatform}</span>
          <svg className="w-5 h-5 ml-2 -mr-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
          
          <div className="absolute inset-0 rounded-lg ring-2 ring-white/20 group-hover:ring-white/40"></div>
        </button>

        {/* Dashboard Preview Hint */}
        <div className="mt-16 relative mx-auto w-full max-w-3xl perspective-1000">
            <div className="relative rounded-t-xl bg-gray-800 border-x border-t border-gray-700 p-4 shadow-2xl transform rotate-x-12 opacity-50 blur-sm hover:blur-0 hover:opacity-100 transition-all duration-700 ease-out translate-y-10 hover:translate-y-0">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="grid grid-cols-3 gap-4 h-32">
                    <div className="bg-gray-700/50 rounded h-full animate-pulse"></div>
                    <div className="bg-gray-700/50 rounded h-full animate-pulse delay-100"></div>
                    <div className="bg-gray-700/50 rounded h-full animate-pulse delay-200"></div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;