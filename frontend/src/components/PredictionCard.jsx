import React from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, CheckCircle, RefreshCw, AlertCircle, FileText } from 'lucide-react';
import { getTranslatedDiseaseName, getTranslatedTip } from '../services/translations';

export default function PredictionCard({ prediction, confidence, imagePreviewUrl, onReset, tip }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  // Get translations
  const translatedPrediction = getTranslatedDiseaseName(prediction, currentLang);
  const translatedTip = getTranslatedTip(prediction, currentLang) || tip;

  // Check if plant is healthy based on predicted label
  const isHealthy = prediction.toLowerCase().includes('healthy');
  
  // Parse confidence string (e.g. "97%") to integer for progress bar
  const confidenceValue = parseInt(confidence.replace('%', '')) || 0;

  // Determine dynamic styles based on health condition
  const cardStyles = isHealthy 
    ? {
        borderClass: "border-slate-100 bg-white shadow-xl shadow-slate-100/40",
        textClass: "text-transparent bg-clip-text bg-gradient-to-r from-leaf to-emerald-600",
        icon: <CheckCircle className="h-12 w-12 text-leaf flex-shrink-0" />,
        badgeText: t('result.healthyBadge', 'Healthy Crop Status'),
        badgeClass: "bg-mint-50 text-leaf border-mint-100/80 shadow-sm"
      }
    : {
        borderClass: "border-slate-100 bg-white shadow-xl shadow-slate-100/40",
        textClass: "text-transparent bg-clip-text bg-gradient-to-r from-peach-600 to-orange-600",
        icon: <AlertTriangle className="h-12 w-12 text-peach-500 flex-shrink-0" />,
        badgeText: t('result.diseaseBadge', 'Disease Detected'),
        badgeClass: "bg-peach-50 text-peach-600 border-peach-100/80 shadow-sm"
      };

  const tipStyles = isHealthy
    ? {
        bg: "bg-mint-50/40",
        border: "border-mint-100/80",
        label: "text-leaf",
        title: t('result.careTitle', 'Recommended Care')
      }
    : {
        bg: "bg-blush-50/30",
        border: "border-blush-100/80",
        label: "text-blush-600",
        title: t('result.cureTitle', 'Treatment & Cure Plan')
      };

  const handleDownloadPdf = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert("Please allow popups to download the PDF report.");
      return;
    }

    const reportTitle = currentLang === 'hi' ? 'फसल स्वास्थ्य निदान रिपोर्ट' : currentLang === 'gu' ? 'પાક આરોગ્ય નિદાન અહેવાલ' : 'Crop Health Diagnostics Report';
    const dateLabel = currentLang === 'hi' ? 'दिनांक और समय' : currentLang === 'gu' ? 'તારીખ અને સમય' : 'Date & Time';
    const langLabel = currentLang === 'hi' ? 'भाषा' : currentLang === 'gu' ? 'ભાષા' : 'Language';
    const resultLabel = currentLang === 'hi' ? 'निदान का परिणाम' : currentLang === 'gu' ? 'નિદાન પરિણામ' : 'Diagnostic Result';
    const confidenceLabel = currentLang === 'hi' ? 'विश्वास स्तर' : currentLang === 'gu' ? 'આત્મવિશ્વાસ સ્તર' : 'Confidence Level';
    const treatmentLabel = currentLang === 'hi' ? 'अनुशंसित उपचार और देखभाल योजना' : currentLang === 'gu' ? 'ભલામણ કરેલ સારવાર અને સંભાળ યોજના' : 'Recommended Treatment & Care Plan';
    const noteLabel = currentLang === 'hi' ? 'विवरण' : currentLang === 'gu' ? 'વર્ણન' : 'Description';
    const noteContent = isHealthy 
      ? t('result.healthyDesc') 
      : t('result.diseaseDesc');

    printWindow.document.write(`
      <html>
        <head>
          <title>${reportTitle} - ${translatedPrediction}</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #1e293b; line-height: 1.6; background-color: #ffffff; }
            .header { text-align: center; border-bottom: 3px solid #16a34a; padding-bottom: 20px; margin-bottom: 30px; }
            .logo { font-size: 28px; font-weight: 800; color: #16a34a; letter-spacing: 0.5px; }
            .title { font-size: 22px; font-weight: 700; color: #334155; margin-top: 10px; text-transform: uppercase; }
            .meta { font-size: 13px; color: #64748b; margin-top: 8px; }
            .section { margin-bottom: 25px; background: #ffffff; }
            .section-title { font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: #475569; border-bottom: 2px solid #f1f5f9; padding-bottom: 8px; margin-bottom: 15px; }
            .result-box { display: flex; align-items: center; background: #f8fafc; border: 1px solid #e2e8f0; padding: 22px; border-radius: 16px; margin-bottom: 25px; }
            .result-prediction { font-size: 24px; font-weight: 800; color: ${isHealthy ? '#16a34a' : '#ea580c'}; }
            .result-confidence { font-size: 15px; font-weight: 700; color: #475569; margin-top: 6px; }
            .desc-text { font-size: 14px; color: #334155; margin-bottom: 20px; line-height: 1.6; }
            .tip-box { background: ${isHealthy ? '#f0fdf4' : '#fff7ed'}; border: 1.5px dashed ${isHealthy ? '#bbf7d0' : '#ffedd5'}; padding: 22px; border-radius: 16px; color: #1e293b; font-size: 15px; font-weight: 500; }
            .tip-title { font-size: 12px; font-weight: 800; text-transform: uppercase; color: ${isHealthy ? '#15803d' : '#c2410c'}; margin-bottom: 10px; letter-spacing: 0.5px; }
            .footer { text-align: center; font-size: 11px; color: #94a3b8; margin-top: 80px; border-top: 1px solid #e2e8f0; padding-top: 25px; }
            @media print {
              body { padding: 0; }
              button { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">🌿 Botanica AI</div>
            <div class="title">${reportTitle}</div>
            <div class="meta">${dateLabel}: ${new Date().toLocaleString()} &nbsp;|&nbsp; ${langLabel}: ${currentLang.toUpperCase()}</div>
          </div>
          
          <div class="section">
            <div class="section-title">${resultLabel}</div>
            <div class="result-box">
              <div>
                <div class="result-prediction">${translatedPrediction}</div>
                <div class="result-confidence">${confidenceLabel}: ${confidence}</div>
              </div>
            </div>
          </div>

          ${imagePreviewUrl ? `
          <div class="section">
            <div class="section-title">${currentLang === 'hi' ? 'विश्लेषण किया गया नमूना' : currentLang === 'gu' ? 'વિશ્લેષણ નમૂનો' : 'Analyzed Sample'}</div>
            <div style="text-align: center; background: #f8fafc; border: 1px solid #e2e8f0; padding: 15px; border-radius: 16px; margin-bottom: 25px;">
              <img src="${imagePreviewUrl}" style="max-height: 200px; max-width: 100%; border-radius: 12px; object-fit: contain;" />
            </div>
          </div>
          ` : ''}

          <div class="section">
            <div class="section-title">${noteLabel}</div>
            <p class="desc-text">${noteContent}</p>
          </div>

          <div class="section">
            <div class="section-title">${treatmentLabel}</div>
            <div class="tip-box">
              <div class="tip-title">📋 ${tipStyles.title}</div>
              <div>${translatedTip}</div>
            </div>
          </div>

          <div class="footer">
            Generated by Botanica AI Crop Protection System. All rights reserved. &copy; ${new Date().getFullYear()}
          </div>
          
          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
                window.onafterprint = function() {
                  window.close();
                };
              }, 300);
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className={`w-full max-w-xl mx-auto border rounded-3xl p-6 md:p-8 backdrop-blur-sm transition-all duration-500 ${cardStyles.borderClass}`}>
      
      {/* Result Status Badge */}
      <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-6">
        <div className={`inline-flex items-center space-x-1.5 border px-3.5 py-1.5 rounded-full text-xs font-bold ${cardStyles.badgeClass}`}>
          {isHealthy ? <CheckCircle className="h-3.5 w-3.5" /> : <AlertCircle className="h-3.5 w-3.5" />}
          <span>{cardStyles.badgeText}</span>
        </div>
        <span className="text-xxs text-slate-400 font-mono">{t('result.diagnostics', 'Inference Diagnostics')}</span>
      </div>

      {/* Uploaded Leaf Image Preview */}
      {imagePreviewUrl && (
        <div className="mb-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
            {t('result.analyzedSample', 'Analyzed Sample')}
          </p>
          <div className="w-full rounded-2xl overflow-hidden border border-slate-150 bg-slate-50/50 flex items-center justify-center max-h-52 shadow-inner">
            <img
              src={imagePreviewUrl}
              alt="Analyzed leaf"
              className="max-h-52 max-w-full object-contain"
            />
          </div>
        </div>
      )}

      {/* Main Diagnosis Content */}
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8 mb-8 text-center md:text-left relative">
        
        {/* Diagnostic Icon */}
        <div className="p-4 rounded-3xl bg-slate-50 border border-slate-150 shadow-sm flex items-center justify-center">
          {cardStyles.icon}
        </div>
        
        <div className="flex-1">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
            {t('result.diagnosisResult', 'Diagnosis Result')}
          </h3>
          <h2 className={`text-3xl sm:text-4xl font-extrabold mb-3 tracking-tight ${cardStyles.textClass}`}>
            {translatedPrediction}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {isHealthy 
              ? t('result.healthyDesc') 
              : t('result.diseaseDesc')
            }
          </p>
        </div>
      </div>

      {/* Action Plan / Precaution section */}
      {translatedTip && (
        <div className={`border p-5 rounded-2xl mb-6 text-left ${tipStyles.bg} ${tipStyles.border}`}>
          <h4 className={`text-xs font-extrabold uppercase tracking-widest mb-2 flex items-center ${tipStyles.label}`}>
            <CheckCircle className="h-4 w-4 mr-1.5" />
            {tipStyles.title}
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed font-sans font-medium">
            {translatedTip}
          </p>
        </div>
      )}

      {/* Confidence Level Meter */}
      <div className="bg-slate-50/50 border border-slate-150 p-5 rounded-2xl mb-6">
        <div className="flex items-center justify-between mb-3 text-sm">
          <span className="text-slate-500 font-bold">{t('result.confidenceLevel', 'Confidence Level')}</span>
          <span className={`font-extrabold ${cardStyles.textClass}`}>{confidence}</span>
        </div>
        
        {/* Progress Bar Container */}
        <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden shadow-inner border border-slate-200">
          <div 
            className={`h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r ${isHealthy ? 'from-leaf to-emerald-500' : 'from-peach-500 to-orange-500'}`}
            style={{ width: `${confidenceValue}%` }}
          />
        </div>
        <p className="text-xxs text-slate-400 mt-2 font-mono text-right">
          tflite-inference.score: {(confidenceValue/100).toFixed(4)}
        </p>
      </div>

      {/* Side-by-Side Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button 
          onClick={handleDownloadPdf}
          className="flex-1 inline-flex items-center justify-center bg-leaf hover:bg-green-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-md shadow-green-600/10 hover:shadow-lg hover:shadow-green-600/20 group"
        >
          <FileText className="mr-2 h-5 w-5" />
          {t('result.downloadPdf', 'Download PDF Report')}
        </button>
        <button 
          onClick={onReset}
          className="flex-1 inline-flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 px-6 rounded-2xl border border-slate-200 transition-all duration-300 hover:scale-[1.02] active:scale-95 group"
        >
          <RefreshCw className="mr-2 h-5 w-5 group-hover:rotate-180 transition-transform duration-500" />
          {t('result.analyzeAnother', 'Analyze Another')}
        </button>
      </div>
    </div>
  );
}
