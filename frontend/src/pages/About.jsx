import React from 'react';
import { Target, Server, ShieldCheck, ChevronRight } from 'lucide-react';

export default function About() {
  const stackItems = [
    {
      category: "Frontend",
      tech: "React.js + Vite",
      details: "Configured with tailwindcss styling, responsive routers, and Axios request agents."
    },
    {
      category: "Backend",
      tech: "Flask + CORS",
      details: "Lightweight API endpoints mapping uploaded files and handling requests."
    },
    {
      category: "Machine Learning",
      tech: "TensorFlow Lite",
      details: "Compiled flatbuffer classifier models configured to process crops leaf images."
    },
    {
      category: "Image Processing",
      tech: "Pillow & NumPy",
      details: "Standardized image conversions to RGB mode, resizing, and array normalizations."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-16 flex-1">
      
      {/* Title Header */}
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-800 mb-4">
          About Botanica AI
        </h1>
        <p className="text-base sm:text-lg text-slate-500">
          Botanica is a full-stack crop health classification prototype designed to identify botanical leaf diseases from images using localized edge-adapted machine learning.
        </p>
      </div>

      {/* Project details card grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white border border-slate-100/80 rounded-2xl p-6 shadow-md shadow-slate-100/30">
          <div className="bg-mint-50 p-3 rounded-lg text-leaf inline-block mb-4">
            <Target className="h-6 w-6" />
          </div>
          <h3 className="font-bold text-slate-800 text-lg mb-2">Our Mission</h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            To provide accessible, high-speed, and accurate botanical diagnostics to gardeners and farmers to mitigate yield losses and foster sustainable plant care.
          </p>
        </div>

        <div className="bg-white border border-slate-100/80 rounded-2xl p-6 shadow-md shadow-slate-100/30">
          <div className="bg-mint-50 p-3 rounded-lg text-leaf inline-block mb-4">
            <Server className="h-6 w-6" />
          </div>
          <h3 className="font-bold text-slate-800 text-lg mb-2">Architecture</h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            Decoupled API server layout. The React frontend handles responsive displays, proxying file payloads to a python Flask runtime loading TFLite tensors.
          </p>
        </div>

        <div className="bg-white border border-slate-100/80 rounded-2xl p-6 shadow-md shadow-slate-100/30">
          <div className="bg-sky-50 p-3 rounded-lg text-sky-600 inline-block mb-4">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h3 className="font-bold text-slate-800 text-lg mb-2">Data Standards</h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            Supports 31 plant classifications derived from standard leaf indices covering healthy leaves and common fungal/bacterial blight infections.
          </p>
        </div>
      </div>

      {/* Tech stack section */}
      <div className="bg-slate-50 border border-slate-100/80 rounded-2xl p-8 shadow-inner">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Tech Stack & Tools Used</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stackItems.map((item, idx) => (
            <div key={idx} className="bg-white border border-slate-100 shadow-sm p-5 rounded-xl">
              <span className="text-xxs font-extrabold uppercase text-leaf tracking-wider block mb-1">
                {item.category}
              </span>
              <h4 className="font-bold text-slate-800 text-base mb-2">{item.tech}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{item.details}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
