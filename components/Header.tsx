
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
            <i className="fas fa-id-badge text-white text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-tight">ProResume Portrait</h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">AI Powered Studio</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-indigo-600 transition-colors">How it works</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-full hover:bg-slate-800 transition-colors">
            Share
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
