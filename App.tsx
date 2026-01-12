
import React, { useState } from 'react';
import { transformToProfessional } from './services/geminiService';

const App: React.FC = () => {
  const [original, setOriginal] = useState<string | null>(null);
  const [processed, setProcessed] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginal(reader.result as string);
        setProcessed(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTransform = async () => {
    if (!original) return;
    setLoading(true);
    setError(null);
    try {
      const result = await transformToProfessional(original);
      setProcessed(result);
    } catch (err: any) {
      setError(err.message || 'Error occurred');
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = () => {
    if (!processed) return;
    const link = document.createElement('a');
    link.href = processed;
    link.download = 'pro-portrait.png';
    link.click();
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navigation - Instagram Style */}
      <nav className="border-b border-slate-100 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="max-w-xl mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight italic">ProPortrait</h1>
          <div className="flex gap-4">
            <i className="far fa-heart text-xl"></i>
            <i className="far fa-paper-plane text-xl"></i>
          </div>
        </div>
      </nav>

      <main className="max-w-xl mx-auto pb-20">
        {/* Upload State */}
        {!original && (
          <div className="mt-12 px-6 text-center">
            <div className="aspect-square w-24 h-24 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 rounded-full p-1 mx-auto mb-6">
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                <i className="fas fa-camera text-3xl text-slate-400"></i>
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-2">Upgrade Your Profile</h2>
            <p className="text-slate-500 mb-8 px-8">Transform your casual photos into startup-ready professional portraits instantly.</p>
            
            <label className="inline-block bg-blue-500 text-white font-semibold px-8 py-2 rounded-lg cursor-pointer hover:bg-blue-600 transition-colors">
              Upload Photo
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
          </div>
        )}

        {/* Preview & Action Card */}
        {original && (
          <div className="mt-4 bg-white">
            {/* User Info Bar */}
            <div className="flex items-center px-3 py-3">
              <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden mr-3">
                <img src={original} className="w-full h-full object-cover" alt="User" />
              </div>
              <span className="font-semibold text-sm">Your New Professional Self</span>
              <i className="fas fa-ellipsis-h ml-auto text-slate-400"></i>
            </div>

            {/* Image Display */}
            <div className="relative aspect-square bg-slate-50 overflow-hidden border-y border-slate-100">
              {loading ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/60 backdrop-blur-sm z-10">
                  <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                  <p className="font-semibold text-blue-500 animate-pulse">Rendering your startup look...</p>
                </div>
              ) : null}
              
              <img 
                src={processed || original} 
                className="w-full h-full object-cover transition-opacity duration-500" 
                alt="Profile" 
              />
            </div>

            {/* Interaction Bar */}
            <div className="px-4 py-3">
              <div className="flex items-center gap-4 mb-3">
                {!processed && !loading ? (
                  <button 
                    onClick={handleTransform}
                    className="flex-1 bg-blue-500 text-white font-semibold py-2 rounded-lg shadow-sm hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <i className="fas fa-wand-magic-sparkles"></i>
                    Apply Business Casual
                  </button>
                ) : (
                  <>
                    <i className="far fa-heart text-2xl"></i>
                    <i className="far fa-comment text-2xl"></i>
                    <i className="far fa-paper-plane text-2xl"></i>
                    {processed && (
                      <button onClick={downloadImage} className="ml-auto text-blue-500 font-bold text-sm">
                        DOWNLOAD
                      </button>
                    )}
                  </>
                )}
              </div>

              {/* Status/Description */}
              <div className="text-sm">
                {processed ? (
                  <p><span className="font-bold mr-2">proportrait</span> Looking sharp! Background: IT Office • Style: Business Casual</p>
                ) : (
                  <p className="text-slate-500 italic">Ready for transformation...</p>
                )}
              </div>

              {error && (
                <p className="mt-3 text-red-500 text-xs bg-red-50 p-2 rounded">{error}</p>
              )}

              {original && (
                <button 
                  onClick={() => { setOriginal(null); setProcessed(null); }}
                  className="mt-4 text-xs text-slate-400 font-medium hover:text-slate-600"
                >
                  Discard and try another
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Tab Bar (Visual only for Instagram look) */}
      <div className="fixed bottom-0 left-0 right-0 h-12 bg-white border-t border-slate-100 flex items-center justify-around text-xl">
        <i className="fas fa-home"></i>
        <i className="fas fa-search"></i>
        <i className="far fa-plus-square"></i>
        <i className="fas fa-clapperboard"></i>
        <div className="w-6 h-6 rounded-full bg-slate-200 border border-slate-300"></div>
      </div>
    </div>
  );
};

export default App;
