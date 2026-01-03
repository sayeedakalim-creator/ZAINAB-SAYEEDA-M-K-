
import React from 'react';
import { UserInput, LanguageLevel } from '../types';

interface IdeaFormProps {
  input: UserInput;
  setInput: (input: UserInput) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
}

const IdeaForm: React.FC<IdeaFormProps> = ({ input, setInput, onSubmit, loading }) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as any;
    const val = type === 'checkbox' ? (e.target as any).checked : value;
    setInput({ ...input, [name]: val });
  };

  const contentTypes = [
    'Blog Post', 'Article', 'Social Media Post', 'Reel Script', 'Speech', 
    'Presentation Content', 'Study Material', 'Professional Email', 'Creative Story'
  ];

  const languageLevels: LanguageLevel[] = ['Simple', 'Moderate', 'Advanced'];

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            What's your core idea?
          </label>
          <textarea
            name="idea"
            value={input.idea}
            onChange={handleChange}
            placeholder="E.g., I want to write about why taking breaks is actually more productive than working non-stop."
            className="w-full h-32 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-slate-900 placeholder-slate-400"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Content Type</label>
            <select
              name="contentType"
              value={input.contentType}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 text-slate-900"
            >
              {contentTypes.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Language Level</label>
            <div className="flex bg-slate-100 p-1 rounded-xl gap-1">
              {languageLevels.map(level => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setInput({ ...input, languageLevel: level })}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
                    input.languageLevel === level 
                      ? 'bg-white text-indigo-600 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Target Audience</label>
            <input
              type="text"
              name="audience"
              value={input.audience}
              onChange={handleChange}
              placeholder="e.g. Startup founders"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 text-slate-900"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Tone & Style</label>
            <input
              type="text"
              name="tone"
              value={input.tone}
              onChange={handleChange}
              placeholder="e.g. Friendly"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 text-slate-900"
            />
          </div>
        </div>

        <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-indigo-900">Include 3D Visualization</p>
              <p className="text-xs text-indigo-600">Generate a custom 3D illustration for your content</p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              name="includeImage"
              checked={input.includeImage} 
              onChange={handleChange}
              className="sr-only peer" 
            />
            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading || !input.idea.trim()}
          className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 ${
            loading || !input.idea.trim() 
              ? 'bg-slate-300 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 active:transform active:scale-[0.99]'
          }`}
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Creating text & visuals...
            </>
          ) : (
            'Generate Content & Visuals'
          )}
        </button>
      </div>
    </form>
  );
};

export default IdeaForm;
