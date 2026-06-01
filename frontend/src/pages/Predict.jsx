import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import UploadCard from '../components/UploadCard';
import Loader from '../components/Loader';
import PredictionCard from '../components/PredictionCard';
import ValidationErrorCard from '../components/ValidationErrorCard';
import LowConfidenceCard from '../components/LowConfidenceCard';
import { ShieldAlert, AlertCircle, RefreshCw } from 'lucide-react';
import { predictDisease } from '../services/api';
import { savePrediction } from '../services/historyService';

export default function Predict() {
  const { t } = useTranslation();
  // States: 'upload' | 'loading' | 'result' | 'error' | 'invalid' | 'low_confidence'
  const [step, setStep] = useState('upload');
  const [diagnosis, setDiagnosis] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Validation error details (for invalid images)
  const [validationReason, setValidationReason] = useState('');
  const [validationChecks, setValidationChecks] = useState({});

  // Low confidence data
  const [lowConfidenceData, setLowConfidenceData] = useState(null);

  const handleUpload = async (file, previewUrl) => {
    setImagePreviewUrl(previewUrl);
    setStep('loading');
    setErrorMessage('');
    setValidationReason('');
    setValidationChecks({});
    setLowConfidenceData(null);

    try {
      const result = await predictDisease(file);

      // Check the status field from backend
      if (result.status === 'low_confidence') {
        // Low confidence — show the warning card
        setLowConfidenceData(result);
        setStep('low_confidence');
        // Do NOT save to history for low-confidence results
        return;
      }

      // High confidence success — normal flow
      setDiagnosis(result);
      savePrediction({
        disease: result.prediction,
        confidence: result.confidence,
        imageUrl: previewUrl,
        tip: result.tip
      });
      setStep('result');

    } catch (error) {
      console.error('Prediction API error:', error);

      if (error.type === 'invalid_image') {
        // Image validation failed — show the validation error card
        setValidationReason(error.reason || error.message);
        setValidationChecks(error.checks || {});
        setStep('invalid');
      } else {
        // Generic error (network, server crash, etc.)
        setErrorMessage(error.message);
        setStep('error');
      }
    }
  };

  const handleReset = () => {
    setDiagnosis(null);
    setErrorMessage('');
    setValidationReason('');
    setValidationChecks({});
    setLowConfidenceData(null);
    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }
    setImagePreviewUrl(null);
    setStep('upload');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 flex-1 flex flex-col justify-center">

      {/* Page Title */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-800 mb-3">
          {t('predict.pageTitle', 'Crop Health Assessment')}
        </h1>
        <p className="text-sm sm:text-base text-slate-500 max-w-lg mx-auto">
          {t('predict.pageSubtitle', 'Upload a clear image of a single leaf to run real-time botanical classification.')}
        </p>
      </div>

      {/* Step Container */}
      <div className="flex justify-center items-center w-full">

        {/* STEP: Upload */}
        {step === 'upload' && (
          <div className="w-full">
            <UploadCard onUpload={handleUpload} />

            {/* Tips panel */}
            <div className="mt-8 max-w-xl mx-auto bg-white border border-slate-100 shadow-md shadow-slate-100/30 p-4.5 rounded-2xl flex items-start space-x-3 text-xs text-slate-500">
              <ShieldAlert className="h-5 w-5 text-leaf flex-shrink-0" />
              <div>
                <span className="font-bold text-slate-800">{t('predict.guidelinesTitle', 'Guidelines for best results:')}</span>
                <ul className="list-disc list-inside mt-1 space-y-1 text-slate-500">
                  <li>{t('predict.guideline1', 'Make sure the leaf is centered and well-lit.')}</li>
                  <li>{t('predict.guideline2', 'Avoid multiple leaves or background distractions.')}</li>
                  <li>{t('predict.guideline3', 'Use high quality close-up focus.')}</li>
                  <li>{t('predict.guideline4', 'Only upload plant leaf images — non-plant images will be rejected.')}</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* STEP: Loading */}
        {step === 'loading' && (
          <div className="bg-white border border-slate-100 w-full max-w-md rounded-3xl p-6 shadow-xl shadow-slate-100/40">
            <Loader />
          </div>
        )}

        {/* STEP: Result (high confidence) */}
        {step === 'result' && diagnosis && (
          <div className="w-full">
            <PredictionCard
              prediction={diagnosis.prediction}
              confidence={diagnosis.confidence}
              imagePreviewUrl={imagePreviewUrl}
              onReset={handleReset}
              tip={diagnosis.tip}
            />
          </div>
        )}

        {/* STEP: Invalid Image */}
        {step === 'invalid' && (
          <ValidationErrorCard
            reason={validationReason}
            checks={validationChecks}
            imagePreviewUrl={imagePreviewUrl}
            onReset={handleReset}
          />
        )}

        {/* STEP: Low Confidence */}
        {step === 'low_confidence' && lowConfidenceData && (
          <LowConfidenceCard
            prediction={lowConfidenceData.prediction}
            confidence={lowConfidenceData.confidence}
            message={lowConfidenceData.message}
            imagePreviewUrl={imagePreviewUrl}
            onReset={handleReset}
            tip={lowConfidenceData.tip}
          />
        )}

        {/* STEP: Generic Error */}
        {step === 'error' && (
          <div className="w-full max-w-xl mx-auto">
            <div className="border border-red-100 bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-100/40">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <AlertCircle className="h-8 w-8 text-red-500" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">{t('predict.diagnosisFailed', 'Diagnosis Failed')}</h2>
                  <p className="text-xs text-slate-500">{t('predict.diagnosisFailed', 'The prediction could not be completed')}</p>
                </div>
              </div>

              <div className="bg-red-50/30 border border-red-100/60 rounded-2xl p-4 mb-6">
                <p className="text-sm text-red-500 font-mono leading-relaxed">
                  {errorMessage || t('predict.defaultError', 'An unexpected error occurred. Please try again.')}
                </p>
              </div>

              <div className="text-xs text-slate-500 space-y-1 mb-6">
                <p className="font-bold text-slate-700">{t('predict.commonCauses', 'Common causes:')}</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>{t('predict.cause1', 'Flask backend is not running on port 5000')}</li>
                  <li>{t('predict.cause2', 'Uploaded file is not a valid plant leaf image')}</li>
                  <li>{t('predict.cause3', 'Network connection issue')}</li>
                </ul>
              </div>

              <button
                onClick={handleReset}
                className="w-full inline-flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 px-6 rounded-2xl border border-slate-200 transition"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                {t('predict.tryAgain', 'Try Again')}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
