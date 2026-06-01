import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, Trash2, ShieldCheck } from 'lucide-react';

export default function UploadCard({ onUpload }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef(null);

  // Handle file selection
  const processFile = (file) => {
    if (!file) return;

    // Validate if it is an image type
    if (!file.type.startsWith('image/')) {
      alert("Please upload a valid image file (PNG, JPG, JPEG).");
      return;
    }

    setSelectedFile(file);
    
    // Create local object URL for previewing image in browser
    const fileUrl = URL.createObjectURL(file);
    setPreviewUrl(fileUrl);
  };

  // Click handler to open file browser dialog
  const handleClick = () => {
    fileInputRef.current.click();
  };

  // File input change handler
  const handleInputChange = (e) => {
    const file = e.target.files[0];
    processFile(file);
  };

  // Drag and Drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragActive(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  };

  // Clear file state
  const clearSelection = () => {
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl); // Release memory
      setPreviewUrl(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Trigger classification callback
  const handleDiagnose = () => {
    if (selectedFile && onUpload) {
      onUpload(selectedFile, previewUrl);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      
      {/* File Upload Zone - Futuristic drag area */}
      <div 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={!selectedFile ? handleClick : undefined}
        className={`border-2 border-dashed rounded-3xl p-10 flex flex-col items-center justify-center cursor-pointer transition-all duration-500 relative group glass-panel overflow-hidden
          ${isDragActive 
            ? 'border-leaf bg-mint-50/30 scale-[1.02] shadow-md shadow-green-600/5' 
            : 'border-slate-200 hover:border-leaf/50 hover:shadow-lg hover:shadow-slate-100/50'
          }
          ${selectedFile ? 'cursor-default border-slate-200' : ''}
        `}
      >
        {/* Hidden File Input */}
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleInputChange}
          accept="image/png, image/jpeg, image/jpg"
          className="hidden"
        />

        {/* Upload Visual State */}
        {!selectedFile ? (
          <div className="text-center py-8 relative z-10">
            <div className="mx-auto w-20 h-20 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-leaf group-hover:bg-mint-50 group-hover:scale-110 transition-all duration-500 mb-6 shadow-sm group-hover:shadow-md">
              <UploadCloud className="h-10 w-10" />
            </div>
            
            <h3 className="font-extrabold text-xl text-slate-800 mb-3 tracking-wide">
              Drag & drop leaf photo here
            </h3>
            
            <p className="text-sm text-slate-500 mb-6 max-w-sm mx-auto leading-relaxed">
              Supports PNG, JPG, or JPEG formats. Size limit is 16MB. Ensure the leaf is clearly visible.
            </p>
            
            <span className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 hover:border-leaf/30 inline-block shadow-sm">
              Browse Files
            </span>
          </div>
        ) : (
          /* Preview Visual State */
          <div className="w-full flex flex-col items-center">
            <div className="relative w-full max-h-72 rounded-2xl overflow-hidden border border-slate-150 mb-6 bg-slate-50/50 flex items-center justify-center shadow-inner">
              <img 
                src={previewUrl} 
                alt="Uploaded leaf preview" 
                className="max-h-72 max-w-full object-contain"
              />
            </div>
            
            {/* Info details */}
            <div className="w-full bg-slate-50 border border-slate-150 p-4 rounded-2xl flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3 overflow-hidden pr-2">
                <ImageIcon className="h-5 w-5 text-leaf flex-shrink-0" />
                <div className="text-left overflow-hidden">
                  <p className="text-sm font-bold text-slate-800 truncate">{selectedFile.name}</p>
                  <p className="text-xs text-slate-500">{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                </div>
              </div>
              
              <button 
                onClick={clearSelection} 
                className="text-slate-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors"
                title="Remove photo"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
            
            <button 
              onClick={handleDiagnose}
              className="w-full inline-flex items-center justify-center bg-leaf hover:bg-green-700 text-white font-extrabold py-4 px-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-md shadow-green-600/10 hover:shadow-lg hover:shadow-green-600/20"
            >
              <ShieldCheck className="mr-3 h-6 w-6" />
              Run Health Assessment
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
