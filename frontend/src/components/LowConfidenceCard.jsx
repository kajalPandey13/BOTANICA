import React from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, RefreshCw, HelpCircle } from 'lucide-react';
import { getTranslatedDiseaseName, getTranslatedTip } from '../services/translations';

export default function LowConfidenceCard({ prediction, confidence, message, imagePreviewUrl, onReset, tip }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  // Get translations
  const translatedPrediction = getTranslatedDiseaseName(prediction, currentLang);
  const translatedTip = getTranslatedTip(prediction, currentLang) || tip;

  // Check language-specific default messages
  const getWarningMessage = () => {
    if (message) return message;
    if (currentLang === 'hi') {
      return 'मॉडल आत्मविश्वास से रोग की पहचान नहीं कर सका। कृपया अधिक स्पष्ट छवि के साथ प्रयास करें।';
    }
    if (currentLang === 'gu') {
      return 'મોડેલ આત્મવિશ્વાસ સાથે રોગ ઓળખી શક્યું નથી. કૃપા કરીને વધુ સ્પષ્ટ ફોટો સાથે પ્રયાસ કરો।';
    }
    return "The model could not confidently identify the disease. Please try with a clearer image.";
  };

  // Parse confidence string (e.g. "45%") to integer for progress bar
  const confidenceValue = parseInt(confidence?.replace('%', '')) || 0;

  return (
    <div className="w-full max-w-xl mx-auto validation-error-enter">
      <div className="border border-amber-100/80 bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-amber-50/40 overflow-hidden relative">

        {/* Amber gradient accent at top */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400"></div>

        {/* Status Badge */}
        <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-6 pt-2">
          <div className="inline-flex items-center space-x-1.5 border border-amber-200 bg-amber-50 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-700 shadow-sm">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>{t('lowConfidence.badge', 'Low Confidence Result')}</span>
          </div>
          <span className="text-xxs text-slate-400 font-mono">{t('lowConfidence.subbadge', 'Uncertain Diagnosis')}</span>
        </div>

        {/* Uploaded image preview */}
        {imagePreviewUrl && (
          <div className="mb-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
              {t('result.analyzedSample', 'Analyzed Sample')}
            </p>
            <div className="w-full rounded-2xl overflow-hidden border border-slate-150 bg-slate-50/50 flex items-center justify-center max-h-44 shadow-inner">
              <img
                src={imagePreviewUrl}
                alt="Analyzed leaf"
                className="max-h-44 max-w-full object-contain"
              />
            </div>
          </div>
        )}

        {/* Main Warning */}
        <div className="flex items-start space-x-4 mb-6">
          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-100/80 shadow-sm flex-shrink-0">
            <HelpCircle className="h-8 w-8 text-amber-500" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-800 mb-1">
              {t('lowConfidence.title', 'Uncertain Prediction')}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {getWarningMessage()}
            </p>
          </div>
        </div>

        {/* Tentative prediction (shown faded) */}
        <div className="bg-amber-50/30 border border-amber-100/60 rounded-2xl p-4 mb-5">
          <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-2">
            {t('lowConfidence.tentative', 'Tentative Prediction (Unconfirmed)')}
          </p>
          <p className="text-lg font-extrabold text-slate-700/60">
            {translatedPrediction}
          </p>

          {/* Low confidence bar */}
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1.5 text-xs">
              <span className="text-slate-500 font-bold">{t('result.confidenceLevel', 'Confidence')}</span>
              <span className="font-extrabold text-amber-600">{confidence}</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner border border-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-400 transition-all duration-1000 ease-out"
                style={{ width: `${confidenceValue}%` }}
              />
            </div>
            <p className="text-xxs text-amber-600 mt-1.5 font-semibold">
              {t('lowConfidence.warning', '⚠ Below 70% confidence threshold — result may be inaccurate')}
            </p>
          </div>
        </div>

        {/* Tip if available */}
        {translatedTip && (
          <div className="bg-slate-50/60 border border-slate-100 rounded-2xl p-4 mb-5">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
              {t('lowConfidence.possibleTreatment', 'Possible Treatment (if diagnosis is correct)')}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {translatedTip}
            </p>
          </div>
        )}

        {/* Retry Button */}
        <button
          onClick={onReset}
          className="w-full inline-flex items-center justify-center bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold py-4 px-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-md shadow-amber-500/10 hover:shadow-lg hover:shadow-amber-500/20"
        >
          <RefreshCw className="mr-3 h-5 w-5" />
          {t('lowConfidence.retry', 'Upload a Clearer Photo')}
        </button>
      </div>
    </div>
  );
}
