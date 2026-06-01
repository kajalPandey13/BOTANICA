import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import HeroSection from '../components/HeroSection';
import WeatherDashboard from '../components/WeatherDashboard';
import { Zap, Cpu, Search, HeartPulse } from 'lucide-react';

export default function Home() {
  const { t } = useTranslation();

  const features = [
    {
      icon: <Zap className="h-6 w-6 text-leaf" />,
      title: t('home.feature1Title', 'Real-time Diagnostics'),
      description: t('home.feature1Desc', 'Get classification results within milliseconds of image upload.')
    },
    {
      icon: <Cpu className="h-6 w-6 text-emerald-400" />,
      title: t('home.feature2Title', 'Edge TFLite Inference'),
      description: t('home.feature2Desc', 'Leverages lightweight TensorFlow Lite model compilation for high-speed computation.')
    },
    {
      icon: <Search className="h-6 w-6 text-teal-400" />,
      title: t('home.feature3Title', 'High Precision'),
      description: t('home.feature3Desc', 'Trained on thousands of leaves images from the verified PlantVillage catalog.')
    },
    {
      icon: <HeartPulse className="h-6 w-6 text-leaf" />,
      title: t('home.feature4Title', 'Crop Safety'),
      description: t('home.feature4Desc', 'Covers 31 unique categories representing healthy crops and common disease profiles.')
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <HeroSection />

      {/* Weather Dashboard Section */}
      <section className="py-12 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <WeatherDashboard />
         </div>
      </section>

      {/* Benefits / Features grid */}
      <section className="py-20 bg-slate-50/50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-800 mb-4">
              {t('home.benefitsTitle', 'Advanced Crop Diagnostic Features')}
            </h2>
            <p className="text-lg text-slate-500">
              {t('home.benefitsSubtitle', 'Botanica helps farmers, researchers, and gardeners diagnose plant diseases using cutting edge AI models.')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className="glass-panel glass-panel-hover rounded-3xl p-6 shadow-md shadow-slate-100/30 border border-white"
              >
                <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl inline-block mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Stats Dashboard Section */}
      <section className="py-16 bg-white relative overflow-hidden border-t border-slate-100 futuristic-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            
            <div className="glass-panel p-6 rounded-3xl border border-white hover:border-leaf/10 transition-all duration-300 shadow-md shadow-slate-100/40">
              <p className="text-4xl font-extrabold text-slate-800 mb-2 tracking-tight">98.9%</p>
              <p className="text-xs uppercase tracking-wider font-bold text-leaf">{t('home.stats1Title', 'Classification Accuracy')}</p>
            </div>
            
            <div className="glass-panel p-6 rounded-3xl border border-white hover:border-mint-200 transition-all duration-300 shadow-md shadow-slate-100/40">
              <p className="text-4xl font-extrabold text-slate-800 mb-2 tracking-tight">1.2M+</p>
              <p className="text-xs uppercase tracking-wider font-bold text-mint-600">{t('home.stats2Title', 'Leaves Evaluated')}</p>
            </div>

            <div className="glass-panel p-6 rounded-3xl border border-white hover:border-sky-200 transition-all duration-300 shadow-md shadow-slate-100/40">
              <p className="text-4xl font-extrabold text-slate-800 mb-2 tracking-tight">&lt; 300ms</p>
              <p className="text-xs uppercase tracking-wider font-bold text-sky-600">{t('home.stats3Title', 'Inference Speed')}</p>
            </div>

            <div className="glass-panel p-6 rounded-3xl border border-white hover:border-leaf/10 transition-all duration-300 shadow-md shadow-slate-100/40">
              <p className="text-4xl font-extrabold text-slate-800 mb-2 tracking-tight">24/7</p>
              <p className="text-xs uppercase tracking-wider font-bold text-leaf">{t('home.stats4Title', 'Real-Time Diagnostics')}</p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-mint-50/20 via-white to-mint-50/20 border-t border-b border-slate-100 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-leaf/5 glow-orb"></div>
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">
            {t('home.ctaTitle', 'Ready to evaluate your crops?')}
          </h2>
          <p className="text-base text-slate-500 mb-8 max-w-xl mx-auto">
            {t('home.ctaDesc', 'Take a clear close-up picture of the plant leaf, upload it to our secure system, and review your health report instantly.')}
          </p>
          <Link 
            to="/predict" 
            className="inline-flex bg-leaf hover:bg-green-700 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-green-600/10 btn-glow-emerald"
          >
            {t('home.ctaBtn', 'Start Diagnostics Now')}
          </Link>
        </div>
      </section>

    </div>
  );
}
