import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldX, RefreshCw, CheckCircle2, XCircle, Camera, Sun, Focus, Leaf } from 'lucide-react';

export default function ValidationErrorCard({ reason, checks, imagePreviewUrl, onReset }) {
  const { t } = useTranslation();

  const getCheckTranslation = (key, passed, message) => {
    const translations = {
      dimensions: {
        name: t('validation.check_dimensions_name', 'Dimensions'),
        passedMsg: t('validation.check_dimensions_passed', 'Image dimensions OK.'),
        failedMsg: t('validation.check_dimensions_failed', 'Image is too small.')
      },
      uniformity: {
        name: t('validation.check_uniformity_name', 'Uniformity'),
        passedMsg: t('validation.check_uniformity_passed', 'Image detail variation OK.'),
        failedMsg: t('validation.check_uniformity_failed', 'Image is blank or solid color.')
      },
      brightness: {
        name: t('validation.check_brightness_name', 'Brightness'),
        passedMsg: t('validation.check_brightness_passed', 'Lighting level OK.'),
        failedMsg: t('validation.check_brightness_failed', 'Image is too dark or too bright.')
      },
      blurriness: {
        name: t('validation.check_blurriness_name', 'Sharpness'),
        passedMsg: t('validation.check_blurriness_passed', 'Image focus is sharp.'),
        failedMsg: t('validation.check_blurriness_failed', 'Image is too blurry.')
      },
      green_content: {
        name: t('validation.check_green_content_name', 'Plant Detection'),
        passedMsg: t('validation.check_green_content_passed', 'Green plant leaf detected.'),
        failedMsg: t('validation.check_green_content_failed', 'No green leaf detected (unsupported crop).')
      },
      edge_density: {
        name: t('validation.check_edge_density_name', 'Texture Detail'),
        passedMsg: t('validation.check_edge_density_passed', 'Natural leaf textures detected.'),
        failedMsg: t('validation.check_edge_density_failed', 'Texture is too smooth (not a leaf).')
      },
      file_integrity: {
        name: t('validation.check_file_integrity_name', 'File Integrity'),
        passedMsg: t('validation.check_file_integrity_passed', 'File opened successfully.'),
        failedMsg: t('validation.check_file_integrity_failed', 'Corrupted file or invalid format.')
      }
    };

    const item = translations[key] || {
      name: key.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      passedMsg: message,
      failedMsg: message
    };

    return {
      name: item.name,
      message: passed ? item.passedMsg : item.failedMsg
    };
  };

  const getReasonTranslation = (reason) => {
    if (!reason) return t('validation.defaultReason', 'This image does not appear to contain a valid plant leaf.');
    
    const lower = reason.toLowerCase();
    if (lower.includes('too small') || lower.includes('minimum is')) {
      return t('validation.reason_dimensions', 'The image is too small. Please upload a high-resolution image of the leaf.');
    }
    if (lower.includes('blank') || lower.includes('solid color') || lower.includes('uniformity')) {
      return t('validation.reason_uniformity', 'The image appears blank or a single solid color. Please upload a clear photo of a plant leaf.');
    }
    if (lower.includes('too dark')) {
      return t('validation.reason_too_dark', 'The image is too dark. Please ensure the leaf is well-lit.');
    }
    if (lower.includes('too bright')) {
      return t('validation.reason_too_bright', 'The image is too bright or overexposed. Please upload a photo with normal lighting.');
    }
    if (lower.includes('blurry') || lower.includes('blur')) {
      return t('validation.reason_blur', 'The image is too blurry. Please make sure your camera is in focus and retry.');
    }
    if (lower.includes('no plant') || lower.includes('green content') || lower.includes('not a plant') || lower.includes('green leaf')) {
      return t('validation.reason_no_green', 'No plant leaf detected. Only plant leaves or green crops are supported.');
    }
    if (lower.includes('no natural edges') || lower.includes('texture') || lower.includes('edge density')) {
      return t('validation.reason_edge', 'Invalid texture or structure. This does not look like a natural leaf image.');
    }
    if (lower.includes('cannot open') || lower.includes('corrupted') || lower.includes('integrity')) {
      return t('validation.reason_integrity', 'Cannot open the image file. Please upload a valid JPG, JPEG, or PNG image.');
    }
    
    return reason;
  };

  // Convert checks object to array for rendering
  const checkList = checks ? Object.entries(checks).map(([key, value]) => {
    const details = getCheckTranslation(key, value.passed, value.message);
    return {
      key,
      name: details.name,
      message: details.message,
      passed: value.passed
    };
  }) : [];

  return (
    <div className="w-full max-w-xl mx-auto validation-error-enter">

      {/* Main Error Card */}
      <div className="border border-red-100/80 bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-red-50/40 overflow-hidden relative">

        {/* Subtle red gradient accent at top */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-400 via-orange-400 to-amber-400"></div>

        {/* Header with animated icon */}
        <div className="flex items-center space-x-4 mb-6 pt-2">
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-100/80 shadow-sm validation-shake">
            <ShieldX className="h-9 w-9 text-red-500" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
              {t('validation.invalidTitle', 'Invalid Image Detected')}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t('validation.invalidSubtitle', 'This image cannot be used for disease prediction')}
            </p>
          </div>
        </div>

        {/* Uploaded image preview (small) */}
        {imagePreviewUrl && (
          <div className="mb-5 rounded-2xl overflow-hidden border border-slate-150 bg-slate-50/50 flex items-center justify-center max-h-40 shadow-inner">
            <img
              src={imagePreviewUrl}
              alt="Rejected upload"
              className="max-h-40 max-w-full object-contain opacity-60"
            />
          </div>
        )}

        {/* Main reason message */}
        <div className="bg-red-50/40 border border-red-100/60 rounded-2xl p-4 mb-5">
          <p className="text-sm text-red-600 font-semibold leading-relaxed">
            {getReasonTranslation(reason)}
          </p>
        </div>

        {/* Validation Checklist */}
        {checkList.length > 0 && (
          <div className="bg-slate-50/60 border border-slate-100 rounded-2xl p-4 mb-5">
            <p className="text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-3">
              {t('validation.checkTitle', 'Validation Checks')}
            </p>
            <div className="space-y-2">
              {checkList.map((check, index) => (
                <div key={index} className="flex items-center space-x-2.5">
                  {check.passed ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                  )}
                  <span className={`text-xs font-medium ${check.passed ? 'text-slate-500' : 'text-red-600 font-bold'}`}>
                    {check.name}
                  </span>
                  <span className="text-xs text-slate-400 hidden sm:inline">
                    — {check.message}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upload Tips */}
        <div className="bg-amber-50/40 border border-amber-100/60 rounded-2xl p-4 mb-6">
          <p className="text-xs font-extrabold text-amber-700 uppercase tracking-widest mb-2.5">
            {t('validation.tipsTitle', 'Tips for a Valid Upload')}
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="flex items-center space-x-2">
              <Leaf className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
              <span className="text-xs text-slate-600">{t('validation.tip1', 'Use a real plant leaf photo')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Sun className="h-3.5 w-3.5 text-amber-500 flex-shrink-0" />
              <span className="text-xs text-slate-600">{t('validation.tip2', 'Ensure good lighting')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Focus className="h-3.5 w-3.5 text-sky-500 flex-shrink-0" />
              <span className="text-xs text-slate-600">{t('validation.tip3', 'Keep image sharp & clear')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Camera className="h-3.5 w-3.5 text-purple-500 flex-shrink-0" />
              <span className="text-xs text-slate-600">{t('validation.tip4', 'Close-up of single leaf')}</span>
            </div>
          </div>
        </div>

        {/* Retry Button */}
        <button
          onClick={onReset}
          className="w-full inline-flex items-center justify-center bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-extrabold py-4 px-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-md shadow-red-500/10 hover:shadow-lg hover:shadow-red-500/20"
        >
          <RefreshCw className="mr-3 h-5 w-5" />
          {t('validation.retryBtn', 'Upload a Different Image')}
        </button>
      </div>
    </div>
  );
}
