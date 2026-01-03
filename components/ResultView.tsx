
import React, { useState } from 'react';
import { GeneratedContent } from '../types';

interface ResultViewProps {
  content: GeneratedContent;
  onReset: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ content, onReset }) => {
  const [activeTab, setActiveTab] = useState<'content' | 'outline' | 'enhancements'>('content');
  const [copySuccess, setCopySuccess] = useState(false);

  const handleCopy = () => {
    const textToCopy = activeTab === 'content' ? content.fullContent : activeTab === 'outline' ? content.outline : content.enhancements;
    navigator.clipboard.writeText(textToCopy);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6 pb-20">
      {content.imageUrl && (
        <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200 overflow-hidden group">
          <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-100">
            <img 
              src={content.imageUrl} 
              alt="Generated 3D Visualization" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <span className="text-white text-xs font-bold uppercase tracking-widest bg-indigo-600/80 px-2 py-1 rounded">
                Generated 3D Visual
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="flex border-b border-slate-100 px-2 bg-slate-50/50 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setActiveTab('outline')}
            className={`px-6 py-4 text-sm font-semibold transition-all border-b-2 whitespace-nowrap ${
              activeTab === 'outline' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Outline
          </button>
          <button
            onClick={() => setActiveTab('content')}
            className={`px-6 py-4 text-sm font-semibold transition-all border-b-2 whitespace-nowrap ${
              activeTab === 'content' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Final Content
          </button>
          <button
            onClick={() => setActiveTab('enhancements')}
            className={`px-6 py-4 text-sm font-semibold transition-all border-b-2 whitespace-nowrap ${
              activeTab === 'enhancements' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Enhancements
          </button>
        </div>

        <div className="p-8 min-h-[400px]">
          <div className="prose prose-slate max-w-none prose-p:leading-relaxed prose-headings:text-slate-900 prose-p:text-slate-700">
            {activeTab === 'outline' && (
              <div className="whitespace-pre-line font-medium text-slate-800 bg-indigo-50/30 p-6 rounded-xl border border-indigo-100/50">
                {content.outline}
              </div>
            )}
            {activeTab === 'content' && (
              <div className="whitespace-pre-line text-lg">
                {content.fullContent}
              </div>
            )}
            {activeTab === 'enhancements' && (
              <div className="whitespace-pre-line text-slate-600 bg-amber-50/30 p-6 rounded-xl border border-amber-100/50">
                {content.enhancements}
              </div>
            )}
          </div>
        </div>

        <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between">
          <button
            onClick={onReset}
            className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Start New Draft
          </button>
          
          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              className={`px-6 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all ${
                copySuccess ? 'bg-emerald-50 text-emerald-600' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
              }`}
            >
              {copySuccess ? 'Copied!' : 'Copy Text'}
            </button>
            <button
              onClick={() => window.print()}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-bold text-sm hover:bg-indigo-700 transition-all shadow-sm"
            >
              Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultView;
