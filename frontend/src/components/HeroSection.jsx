import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mint-50/30 via-white to-white py-20 lg:py-32 futuristic-grid">
      
      {/* Decorative Blur Orbs - Pinterest light background */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-mint-100/30 glow-orb"></div>
      <div className="absolute bottom-10 right-10 w-[600px] h-[600px] rounded-full bg-sky-100/40 glow-orb"></div>
 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          
          {/* Hero Text */}
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-mint-50 border border-mint-100 px-3.5 py-1.5 rounded-full text-xs font-semibold text-leaf mb-6 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 animate-pulse text-leaf" />
              <span className="tracking-wide">{t('hero.badge')}</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-800 mb-6 leading-none font-sans">
              {t('hero.title1')}<span className="bg-clip-text text-transparent bg-gradient-to-r from-leaf to-emerald-600 drop-shadow-[0_1px_5px_rgba(22,163,74,0.15)]">{t('hero.title2')}</span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed font-sans">
              {t('hero.desc')}
            </p>
            
            <div className="flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4">
              <Link 
                to="/predict" 
                className="inline-flex items-center justify-center bg-leaf hover:bg-green-700 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg shadow-green-600/10 group btn-glow-emerald"
              >
                {t('hero.startBtn')}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/about" 
                className="inline-flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-8 py-4 rounded-full border border-slate-200 transition-all shadow-sm"
              >
                {t('hero.howBtn')}
              </Link>
            </div>
          </div>
 
          {/* Hero Visual Feature */}
          <div className="mt-12 sm:mt-16 lg:mt-0 lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-md animate-float">
              
              {/* Card Glow Backplate */}
              <div className="absolute inset-0 bg-gradient-to-tr from-mint-100 to-mint-50/10 rounded-2xl blur-3xl transform rotate-3"></div>
              
              {/* Glassmorphic Panel */}
              <div className="relative glass-panel rounded-3xl p-6 shadow-xl shadow-slate-100 border border-white/80">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <span className="h-3 w-3 rounded-full bg-red-400 shadow-sm"></span>
                    <span className="h-3 w-3 rounded-full bg-yellow-400 shadow-sm"></span>
                    <span className="h-3 w-3 rounded-full bg-green-400 shadow-sm"></span>
                  </div>
                  <span className="text-xxs text-slate-500 font-mono tracking-widest bg-slate-50 px-2.5 py-1 rounded border border-slate-100">SYSTEM_V1.0.LITE</span>
                </div>
                
                {/* Feature Info List */}
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 p-3.5 bg-slate-50/50 rounded-2xl border border-slate-100">
                    <div className="bg-mint-50 p-2 rounded-lg text-leaf">
                      <Leaf className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{t('hero.feature1Title')}</h4>
                      <p className="text-xs text-slate-500">{t('hero.feature1Desc')}</p>
                    </div>
                  </div>
 
                  <div className="flex items-start space-x-3 p-3.5 bg-slate-50/50 rounded-2xl border border-slate-100">
                    <div className="bg-peach-50 p-2 rounded-lg text-peach-600">
                      <ShieldAlert className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{t('hero.feature2Title')}</h4>
                      <p className="text-xs text-slate-500">{t('hero.feature2Desc')}</p>
                    </div>
                  </div>
                </div>
 
                {/* Simulated Success Response */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-medium">{t('hero.accuracy')}</span>
                  <span className="font-extrabold text-leaf">98.45%</span>
                </div>
              </div>
            </div>
          </div>
 
        </div>
      </div>
    </section>
  );
}
