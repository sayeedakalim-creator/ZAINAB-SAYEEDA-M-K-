
import React, { useState } from 'react';
import Header from './components/Header';
import IdeaForm from './components/IdeaForm';
import ResultView from './components/ResultView';
import { UserInput, GeneratedContent, ContentStatus } from './types';
import { generateHumanFirstContent } from './services/gemini';

const App: React.FC = () => {
  const [input, setInput] = useState<UserInput>({
    idea: '',
    contentType: 'Blog Post',
    audience: 'General Public',
    tone: 'Professional yet friendly',
    languageLevel: 'Moderate',
    includeImage: true
  });

  const [status, setStatus] = useState<ContentStatus>(ContentStatus.IDLE);
  const [result, setResult] = useState<GeneratedContent | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(ContentStatus.LOADING);
    setError(null);

    try {
      const data = await generateHumanFirstContent(input);
      setResult(data);
      setStatus(ContentStatus.SUCCESS);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setStatus(ContentStatus.ERROR);
    }
  };

  const handleReset = () => {
    setStatus(ContentStatus.IDLE);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />

      <main className="flex-grow max-w-4xl mx-auto w-full px-4 py-12">
        <div className="mb-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Human Ideas. <span className="text-indigo-600">3D Visuals.</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Refine your raw thoughts into polished content accompanied by stunning 3D visualizations that capture your intent.
          </p>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-700 animate-in fade-in slide-in-from-top-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="font-medium">{error}</p>
          </div>
        )}

        {status === ContentStatus.SUCCESS && result ? (
          <ResultView content={result} onReset={handleReset} />
        ) : (
          <IdeaForm 
            input={input} 
            setInput={setInput} 
            onSubmit={handleSubmit} 
            loading={status === ContentStatus.LOADING} 
          />
        )}
      </main>

      <footer className="py-8 border-t border-slate-200 text-center text-sm text-slate-400">
        <p>© {new Date().getFullYear()} Human-First AI Content Assistant. Crafted for meaningful communication.</p>
      </footer>
    </div>
  );
};

export default App;
