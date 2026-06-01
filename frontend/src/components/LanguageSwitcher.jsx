import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <div className="relative flex items-center space-x-2 group">
      <Globe className="w-5 h-5 text-sky-500 group-hover:text-sky-655 group-hover:text-sky-600 transition-colors" />
      <select
        onChange={changeLanguage}
        value={i18n.language}
        className="bg-slate-50 border border-slate-250 border-slate-200 text-slate-750 text-slate-700 text-sm rounded-lg focus:ring-sky-500 focus:border-sky-500 block w-full p-2.5 outline-none hover:bg-slate-100 transition-colors cursor-pointer appearance-none px-4"
      >
        <option value="en">English</option>
        <option value="hi">हिंदी (Hindi)</option>
        <option value="gu">ગુજરાતી (Gujarati)</option>
      </select>
    </div>
  );
}
