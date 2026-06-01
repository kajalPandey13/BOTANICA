import React, { useState } from 'react';
import axios from 'axios';
import { Search, Thermometer, Droplets, Wind, CloudRain, Cloud, Loader2, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getTranslatedWeatherDescription } from '../services/translations';

export default function WeatherDashboard() {
  const [location, setLocation] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { t, i18n } = useTranslation();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!location.trim()) return;

    setIsLoading(true);
    setError('');
    
    try {
      const response = await axios.get(`http://localhost:5000/api/weather?location=${encodeURIComponent(location)}`);
      if (response.data.status === 'success') {
        setWeatherData(response.data.data);
      } else {
        setError(response.data.message || 'Failed to fetch weather data.');
      }
    } catch (err) {
      console.error(err);
      setError('Unable to connect to weather service. Please check API keys.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 mt-12 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 backdrop-blur-sm relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-sky-500/5 blur-[100px] pointer-events-none"></div>

      <div className="relative z-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-8 flex items-center justify-center space-x-3">
          <Cloud className="w-10 h-10 text-sky-500" />
          <span>{t('weather.title')}</span>
        </h2>

        <form onSubmit={handleSearch} className="mb-12 max-w-xl mx-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-sky-500" />
          </div>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="block w-full pl-14 pr-32 py-5 bg-slate-50 border border-slate-200 rounded-full text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-300 shadow-md shadow-slate-100/20 group-hover:shadow-lg outline-none text-lg"
            placeholder={t('weather.search')}
          />
          <button
            type="submit"
            disabled={isLoading || !location}
            className="absolute right-2 top-2 bottom-2 px-8 bg-sky-500 hover:bg-sky-600 text-white rounded-full font-bold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-md shadow-sky-500/10"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : t('weather.searchBtn', 'Search')}
          </button>
        </form>

        {error && (
          <div className="text-center p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 mb-8 max-w-lg mx-auto font-medium">
            {error}
          </div>
        )}

        {weatherData && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-slate-800 flex items-center justify-center space-x-2">
                <MapPin className="w-6 h-6 text-sky-500" />
                <span>{weatherData.city}</span>
              </h3>
              <p className="text-sky-600 capitalize mt-1 text-lg font-semibold">{getTranslatedWeatherDescription(weatherData.description, i18n.language)}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {/* Temperature Card */}
              <div className="glass-panel glass-panel-hover p-6 rounded-3xl flex flex-col items-center justify-center text-center group border border-white">
                <div className="w-16 h-16 rounded-2xl bg-orange-50 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-orange-100 transition-all duration-300">
                  <Thermometer className="w-8 h-8 text-orange-500" />
                </div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">{t('weather.temp')}</p>
                <p className="text-4xl font-extrabold text-slate-800 tracking-tight">{Math.round(weatherData.temperature)}°C</p>
              </div>

              {/* Humidity Card */}
              <div className="glass-panel glass-panel-hover p-6 rounded-3xl flex flex-col items-center justify-center text-center group border border-white">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-blue-100 transition-all duration-300">
                  <Droplets className="w-8 h-8 text-blue-500" />
                </div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">{t('weather.humidity')}</p>
                <p className="text-4xl font-extrabold text-slate-800 tracking-tight">{weatherData.humidity}%</p>
              </div>

              {/* Wind Card */}
              <div className="glass-panel glass-panel-hover p-6 rounded-3xl flex flex-col items-center justify-center text-center group border border-white">
                <div className="w-16 h-16 rounded-2xl bg-sky-50 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-sky-100 transition-all duration-300">
                  <Wind className="w-8 h-8 text-sky-500" />
                </div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">{t('weather.wind')}</p>
                <p className="text-4xl font-extrabold text-slate-800 tracking-tight">{weatherData.wind_speed} <span className="text-xl text-slate-400 font-normal">m/s</span></p>
              </div>

              {/* Condition Card */}
              <div className="glass-panel glass-panel-hover p-6 rounded-3xl flex flex-col items-center justify-center text-center group border border-white">
                <div className="w-16 h-16 rounded-2xl bg-purple-50 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-purple-100 transition-all duration-300">
                  <CloudRain className="w-8 h-8 text-purple-500" />
                </div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">{t('weather.condition')}</p>
                <p className="text-3xl font-extrabold text-slate-800 tracking-tight capitalize">{weatherData.condition}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
