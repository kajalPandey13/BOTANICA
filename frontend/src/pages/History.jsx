import React, { useState, useEffect } from 'react';
import { getHistory, deleteHistoryItem, clearAllHistory } from '../services/historyService';
import { Trash2, Calendar, CheckCircle, AlertCircle, History as HistoryIcon, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { getTranslatedDiseaseName, getTranslatedTip } from '../services/translations';

export default function History() {
  const [history, setHistory] = useState([]);
  const { t } = useTranslation();

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleDelete = (id) => {
    const updated = deleteHistoryItem(id);
    if (updated) setHistory(updated);
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all prediction history?")) {
      const updated = clearAllHistory();
      if (updated) setHistory(updated);
    }
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4 relative z-10">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-800 flex items-center space-x-3">
            <HistoryIcon className="w-10 h-10 text-leaf" />
            <span>{t('history.title', 'Prediction History')}</span>
          </h1>
          <p className="text-slate-500 mt-3 text-lg">View your past plant disease diagnostics.</p>
        </div>
        
        {history.length > 0 && (
          <button 
            onClick={handleClearAll}
            className="flex items-center space-x-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 hover:border-red-200 px-5 py-2.5 rounded-full transition-all duration-300 shadow-sm"
          >
            <Trash2 className="w-4 h-4" />
            <span className="font-bold tracking-wide">{t('history.clearAll', 'Clear All')}</span>
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="glass-panel p-16 text-center rounded-3xl border border-white shadow-xl shadow-slate-100/50 max-w-2xl mx-auto mt-10">
          <div className="w-24 h-24 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
            <Search className="w-12 h-12 text-slate-400 opacity-50" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-3 tracking-wide">{t('history.noHistory', 'No history found')}</h3>
          <p className="text-slate-500 mb-8 text-lg">You haven't made any predictions yet.</p>
          <Link to="/predict" className="inline-flex items-center justify-center bg-leaf hover:bg-green-700 text-white font-extrabold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-md shadow-green-600/10">
            Start a Prediction
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {history.map((item) => {
            const isItemHealthy = item.disease.toLowerCase().includes('healthy');
            const translatedDisease = getTranslatedDiseaseName(item.disease, i18n.language);
            const translatedTip = getTranslatedTip(item.disease, i18n.language) || item.tip;
            return (
              <div key={item.id} className="glass-panel glass-panel-hover group rounded-3xl overflow-hidden border border-white hover:border-leaf/20 transition-all duration-500 shadow-lg shadow-slate-100/30 relative flex flex-col justify-between">
                
                {/* Delete Button */}
                <button 
                  onClick={() => handleDelete(item.id)}
                  className="absolute top-4 right-4 p-2.5 bg-white/80 hover:bg-red-500 text-slate-500 hover:text-white rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 shadow-md border border-slate-100"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div>
                  <div className="h-56 overflow-hidden bg-slate-100 relative">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt="Crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">No Image</div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`p-2 rounded-xl ${isItemHealthy ? 'bg-mint-50' : 'bg-peach-50'}`}>
                        {isItemHealthy ? (
                           <CheckCircle className="w-6 h-6 text-leaf" />
                        ) : (
                           <AlertCircle className="w-6 h-6 text-peach-500" />
                        )}
                      </div>
                      <h3 className="text-xl font-extrabold text-slate-800 truncate tracking-wide">{translatedDisease}</h3>
                    </div>

                    <div className="flex items-center justify-between text-sm mb-4">
                      <div className="text-slate-500 font-medium">
                        <span>{t('predict.confidence')}: </span>
                        <span className={`font-bold ${isItemHealthy ? 'text-leaf' : 'text-peach-600'}`}>{item.confidence}</span>
                      </div>
                    </div>

                    {translatedTip && (
                      <div className="mb-4">
                        <p className="text-xxs font-bold text-slate-400 uppercase tracking-widest mb-1.5">{t('predict.recommendation')}</p>
                        <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/80 p-3 rounded-xl border border-slate-150 font-medium line-clamp-3">
                          {translatedTip}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="pt-4 border-t border-slate-100 flex items-center text-xs text-slate-450">
                    <Calendar className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                    <span className="text-slate-400 font-medium">{formatDate(item.timestamp)}</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
