
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Human-First AI</h1>
        </div>
        <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-500">
          <span className="text-indigo-600">Assistant</span>
          <a href="#" className="hover:text-slate-900 transition-colors">Library</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Principles</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
